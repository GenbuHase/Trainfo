import type { LineId, TimetableTrip, StationTimetableStore, TrackSegment } from '../types';
import {
  type AnyTimetableTrip,
  type CompactTimetableTrip,
  type PackedTimetableTrip,
  packLineTimetable,
} from '../utils/compactTimetable';
import { LINES_REGISTRY } from './linesRegistry';
import { invalidateGlobalTripMaps } from './timetableData';
import { invalidateTrackGeometryCache } from './trackGeometry';

export interface LineTimetableData {
  globalTimetable: AnyTimetableTrip[];
  trackGeometry: TrackSegment[];
}

export type DayMode = 'weekday' | 'holiday' | 'all';

// 駅時刻表のオンデマンドLRUキャッシュ上限（100路線表示時に全路線の駅時刻表が常駐するのを防止）
const MAX_CACHED_STATION_TIMETABLES = 12;

// 100路線同時ロード時のJSON.parseピークメモリを抑えるため、同時ロード数を制限
const LOAD_CONCURRENCY = 6;

// 現在保持すべきダイヤ種別（'all' はスクリプト互換用。アプリ起動時は SimulationContext から設定される）
let activeDayMode: DayMode = 'all';

// 路線ごとの globalTimetable がどのダイヤ種別で保持されているかを記録
const loadedLineDayMode = new Map<string, DayMode>();

// 省メモリな路線単位 Int32Array プール形式（stops 配列を持たず GC スキャン対象外）の路線別保持マップ
const compactGlobalTimetables = new Map<string, PackedTimetableTrip[]>();

function isBrowserFetchAvailable(): boolean {
  return typeof window !== 'undefined' && typeof fetch === 'function';
}

function getCompactTimetableUrl(lineId: LineId, day: 'weekday' | 'holiday'): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}compact-timetables/${lineId}/${day}.json`;
}

function filterTimetableByDayMode<T extends AnyTimetableTrip>(trips: T[], mode: DayMode): T[] {
  if (mode === 'all') return trips;
  const wantHoliday = mode === 'holiday';
  return trips.filter((t) => t.isHoliday === wantHoliday);
}

// 駅時刻表・軌道ジオメトリの JSON アセット URL をオンデマンドで取得する辞書
// （globalTimetable.json は Vite プラグイン経由の分割・タプル化 JSON を使うため glob から除外し、dist/assets への重複出力を防ぐ）
let stationTimetableUrls: Record<string, () => Promise<string>> | null = null;
let trackGeometryUrls: Record<string, () => Promise<string>> | null = null;

try {
  stationTimetableUrls = import.meta.glob<string>('./lines/*/stationTimetables.json', {
    query: '?url',
    import: 'default',
  });
  trackGeometryUrls = import.meta.glob<string>('./lines/*/trackGeometry.json', {
    query: '?url',
    import: 'default',
  });
} catch {
  // Node.js (tsx) スクリプト実行環境など import.meta.glob が未定義の場合は fs にフォールバック
}

/**
 * 指定された路線IDの走行ダイヤのみをオンデマンドで読み込む。
 * ブラウザ環境では読みやすい JSON（平日/土休日分割＋stopsタプル化）を取得し、
 * 直後に路線単位の Int32Array プールへ詰め替えて小配列を即座に破棄する。
 */
async function loadLineGlobalTimetableOnly(lineId: LineId, mode: DayMode): Promise<AnyTimetableTrip[]> {
  if (isBrowserFetchAvailable() && trackGeometryUrls) {
    if (mode === 'all') {
      const [wdRes, hdRes] = await Promise.all([
        fetch(getCompactTimetableUrl(lineId, 'weekday')),
        fetch(getCompactTimetableUrl(lineId, 'holiday')),
      ]);
      if (!wdRes.ok || !hdRes.ok) {
        throw new Error(`Failed to fetch compact timetable JSON for line ${lineId}: ${wdRes.status} / ${hdRes.status}`);
      }
      const [wd, hd] = await Promise.all([
        wdRes.json() as Promise<CompactTimetableTrip[]>,
        hdRes.json() as Promise<CompactTimetableTrip[]>,
      ]);
      return packLineTimetable([...wd, ...hd]);
    }

    const res = await fetch(getCompactTimetableUrl(lineId, mode));
    if (!res.ok) {
      throw new Error(`Failed to fetch compact ${mode} timetable JSON for line ${lineId}: ${res.status}`);
    }
    const rawTrips = (await res.json()) as CompactTimetableTrip[];
    return packLineTimetable(rawTrips);
  }

  const dynamicFs = 'fs/promises';
  const dynamicPath = 'path';
  const fs: any = await import(/* @vite-ignore */ dynamicFs);
  const path: any = await import(/* @vite-ignore */ dynamicPath);
  const proc = (globalThis as unknown as { process?: { cwd: () => string } }).process;
  const cwd = proc ? proc.cwd() : '.';
  const dir = path.resolve(cwd, `src/data/lines/${lineId}`);
  const gRaw = await fs.readFile(path.join(dir, 'globalTimetable.json'), 'utf-8');
  return filterTimetableByDayMode(JSON.parse(gRaw) as TimetableTrip[], mode);
}

/**
 * 指定された路線IDの走行ダイヤ・軌道ジオメトリをオンデマンドで読み込む
 */
async function loadLineTimetableData(lineId: LineId, mode: DayMode): Promise<LineTimetableData> {
  const tKey = `./lines/${lineId}/trackGeometry.json`;

  if (isBrowserFetchAvailable() && trackGeometryUrls && trackGeometryUrls[tKey]) {
    const tUrl = await trackGeometryUrls[tKey]();
    const [globalTimetable, tRes] = await Promise.all([
      loadLineGlobalTimetableOnly(lineId, mode),
      fetch(tUrl),
    ]);

    if (!tRes.ok) {
      throw new Error(`Failed to fetch trackGeometry JSON for line ${lineId}: ${tRes.status}`);
    }

    const trackGeometry = (await tRes.json()) as TrackSegment[];
    return { globalTimetable, trackGeometry };
  }

  // Node.js (tsx) 環境向けフォールバック: fs で直接読み込む
  const dynamicFs = 'fs/promises';
  const dynamicPath = 'path';
  const fs: any = await import(/* @vite-ignore */ dynamicFs);
  const path: any = await import(/* @vite-ignore */ dynamicPath);
  const proc = (globalThis as unknown as { process?: { cwd: () => string } }).process;
  const cwd = proc ? proc.cwd() : '.';
  const dir = path.resolve(cwd, `src/data/lines/${lineId}`);
  const [gRaw, tRaw] = await Promise.all([
    fs.readFile(path.join(dir, 'globalTimetable.json'), 'utf-8'),
    fs.readFile(path.join(dir, 'trackGeometry.json'), 'utf-8'),
  ]);
  return {
    globalTimetable: filterTimetableByDayMode(JSON.parse(gRaw) as TimetableTrip[], mode),
    trackGeometry: JSON.parse(tRaw),
  };
}

/**
 * 指定された路線IDの駅別時刻表 JSON（stationTimetables.json）のみをオンデマンドで読み込む
 */
async function loadLineStationTimetableData(lineId: LineId): Promise<StationTimetableStore> {
  const sKey = `./lines/${lineId}/stationTimetables.json`;

  if (stationTimetableUrls && stationTimetableUrls[sKey]) {
    const sUrl = await stationTimetableUrls[sKey]();
    const sRes = await fetch(sUrl);
    if (!sRes.ok) {
      throw new Error(`Failed to fetch stationTimetables JSON for line ${lineId}: ${sRes.status}`);
    }
    return (await sRes.json()) as StationTimetableStore;
  }

  // Node.js (tsx) 環境向けフォールバック
  const dynamicFs = 'fs/promises';
  const dynamicPath = 'path';
  const fs: any = await import(/* @vite-ignore */ dynamicFs);
  const path: any = await import(/* @vite-ignore */ dynamicPath);
  const proc = (globalThis as unknown as { process?: { cwd: () => string } }).process;
  const cwd = proc ? proc.cwd() : '.';
  const dir = path.resolve(cwd, `src/data/lines/${lineId}`);
  const sRaw = await fs.readFile(path.join(dir, 'stationTimetables.json'), 'utf-8');
  return JSON.parse(sRaw) as StationTimetableStore;
}

// ロード済み路線のIDセット（globalTimetable + trackGeometry）
const loadedLinesSet = new Set<string>();

// ロード済み駅時刻表のIDセット（挿入順をLRU順序として利用）
const loadedStationTimetablesSet = new Set<string>();

// 進行中のロード Promise キャッシュ（重複ロード防止）
const inFlightLoads = new Map<string, Promise<void>>();
const inFlightStationLoads = new Map<string, Promise<void>>();

// リスナー通知（ロード完了時に購読元へ通知）
type LoadListener = (loadedLineIds: string[]) => void;
const listeners = new Set<LoadListener>();
const stationListeners = new Set<LoadListener>();

export function subscribeTimetableLoad(listener: LoadListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function subscribeStationTimetableLoad(listener: LoadListener): () => void {
  stationListeners.add(listener);
  return () => {
    stationListeners.delete(listener);
  };
}

function notifyListeners() {
  invalidateGlobalTripMaps();
  invalidateTrackGeometryCache();
  const arr = Array.from(loadedLinesSet);
  listeners.forEach((fn) => fn(arr));
}

function notifyStationListeners() {
  const arr = Array.from(loadedStationTimetablesSet);
  stationListeners.forEach((fn) => fn(arr));
}

function touchStationTimetableLRU(lineId: string) {
  if (loadedStationTimetablesSet.has(lineId)) {
    loadedStationTimetablesSet.delete(lineId);
  }
  loadedStationTimetablesSet.add(lineId);

  // 上限を超えた最も古い路線の駅時刻表をメモリから解放
  while (loadedStationTimetablesSet.size > MAX_CACHED_STATION_TIMETABLES) {
    const oldest = loadedStationTimetablesSet.values().next().value;
    if (!oldest) break;
    loadedStationTimetablesSet.delete(oldest);
    const line = LINES_REGISTRY[oldest as LineId];
    if (line) {
      line.stationTimetables = { weekday: {}, holiday: {} };
    }
  }
}

/**
 * 現在アクティブなダイヤ種別（平日 / 土休日 / 全件）を設定する。
 * すでに別モードで読み込み済みの路線がある場合、非アクティブ側のトリップを解放し、
 * 必要に応じてアクティブ側のデータを再取得して差し替える（trackSegments は再利用）。
 */
export function setActiveDayMode(mode: DayMode): void {
  if (activeDayMode === mode) return;
  activeDayMode = mode;

  if (mode === 'all') return;

  // すでに 'all' でロード済みの路線はその場で不要側をフィルタ破棄してメモリを即解放
  let filteredAny = false;
  for (const id of loadedLinesSet) {
    const lineMode = loadedLineDayMode.get(id);
    if (lineMode === 'all') {
      const compact = compactGlobalTimetables.get(id);
      if (compact) {
        compactGlobalTimetables.set(id, filterTimetableByDayMode(compact, mode));
        loadedLineDayMode.set(id, mode);
        filteredAny = true;
      } else {
        const line = LINES_REGISTRY[id as LineId];
        if (line) {
          line.globalTimetable = filterTimetableByDayMode(line.globalTimetable, mode);
          loadedLineDayMode.set(id, mode);
          filteredAny = true;
        }
      }
    }
  }
  if (filteredAny) {
    notifyListeners();
  }
}

export function getActiveDayMode(): DayMode {
  return activeDayMode;
}

/**
 * 読み込んだ走行ダイヤを保持マップへ格納する。
 * ブラウザ環境では compactGlobalTimetables にタプル形式のまま保存し、line.globalTimetable は空にして二重保持を防ぐ。
 */
function storeLoadedGlobalTimetable(lineId: LineId, trips: AnyTimetableTrip[]): void {
  const line = LINES_REGISTRY[lineId];
  if (!line) return;
  if (isBrowserFetchAvailable() && trackGeometryUrls) {
    compactGlobalTimetables.set(lineId, trips as PackedTimetableTrip[]);
    line.globalTimetable = [];
  } else {
    compactGlobalTimetables.delete(lineId);
    line.globalTimetable = trips as TimetableTrip[];
  }
}

/**
 * 指定路線群（未指定時は全ロード済み路線）の走行ダイヤをコンパクト形式のまま結合して返す。
 */
export function getCombinedCompactTimetable(selectedLineIds?: LineId[]): AnyTimetableTrip[] {
  const ids = selectedLineIds !== undefined
    ? selectedLineIds
    : (Object.keys(LINES_REGISTRY) as LineId[]);
  const result: AnyTimetableTrip[] = [];
  for (const id of ids) {
    const compact = compactGlobalTimetables.get(id);
    if (compact) {
      for (let i = 0; i < compact.length; i++) {
        result.push(compact[i]);
      }
      continue;
    }
    const line = LINES_REGISTRY[id];
    if (line && line.globalTimetable.length > 0) {
      for (let i = 0; i < line.globalTimetable.length; i++) {
        result.push(line.globalTimetable[i]);
      }
    }
  }
  return result;
}

function isLineLoadedForCurrentMode(lineId: string): boolean {
  if (!loadedLinesSet.has(lineId)) return false;
  if (activeDayMode === 'all') return true;
  const lineMode = loadedLineDayMode.get(lineId);
  return lineMode === activeDayMode || lineMode === 'all';
}

/**
 * 指定された路線群の走行ダイヤ・軌道ジオメトリを非同期・オンデマンドでロード
 * （LOAD_CONCURRENCY ごとにチャンク処理し、大量同時ロード時の JSON.parse ピークメモリを抑制）
 */
export async function loadLinesTimetables(lineIds: LineId[]): Promise<void> {
  const targetMode = activeDayMode;
  const needed = Array.from(
    new Set(lineIds.filter((id) => !isLineLoadedForCurrentMode(id) && Boolean(LINES_REGISTRY[id])))
  );
  if (needed.length === 0) return;

  let loadedAny = false;

  for (let i = 0; i < needed.length; i += LOAD_CONCURRENCY) {
    const chunk = needed.slice(i, i + LOAD_CONCURRENCY);
    const promises: Promise<void>[] = [];

    for (const id of chunk) {
      const flightKey = `${id}:${targetMode}`;
      if (inFlightLoads.has(flightKey)) {
        promises.push(inFlightLoads.get(flightKey)!);
        continue;
      }

      const loadPromise = (async () => {
        try {
          const line = LINES_REGISTRY[id];
          if (!line) return;

          // すでに trackSegments を保持している場合（平日↔土休日切り替え時など）は globalTimetable のみ差し替える
          const hasTrackSegments = loadedLinesSet.has(id) && line.trackSegments.length > 0;
          if (hasTrackSegments) {
            const globalTimetable = await loadLineGlobalTimetableOnly(id, targetMode);
            // ロード完了時点でも mode が変わっていなければ反映（競合による古いデータ上書きを防止）
            if (activeDayMode === targetMode || targetMode === 'all') {
              storeLoadedGlobalTimetable(id, globalTimetable);
              loadedLineDayMode.set(id, targetMode);
              loadedLinesSet.add(id);
              loadedAny = true;
            }
          } else {
            const data = await loadLineTimetableData(id, targetMode);
            if (activeDayMode === targetMode || targetMode === 'all') {
              storeLoadedGlobalTimetable(id, data.globalTimetable);
              line.trackSegments = data.trackGeometry;
              loadedLineDayMode.set(id, targetMode);
              loadedLinesSet.add(id);
              loadedAny = true;
            }
          }
        } catch (err) {
          console.error(`[TimetableLoader] Failed to load timetable for line ${id}:`, err);
        } finally {
          inFlightLoads.delete(flightKey);
        }
      })();

      inFlightLoads.set(flightKey, loadPromise);
      promises.push(loadPromise);
    }

    await Promise.all(promises);
  }

  if (loadedAny) {
    notifyListeners();
  }
}

/**
 * 指定された路線群の駅別時刻表（stationTimetables.json）を非同期・オンデマンドでロード
 */
export async function loadStationTimetables(lineIds: LineId[]): Promise<void> {
  const needed: LineId[] = [];
  for (const id of lineIds) {
    if (!LINES_REGISTRY[id]) continue;
    if (loadedStationTimetablesSet.has(id)) {
      touchStationTimetableLRU(id);
    } else {
      needed.push(id);
    }
  }
  if (needed.length === 0) return;

  const promises: Promise<void>[] = [];

  for (const id of needed) {
    if (inFlightStationLoads.has(id)) {
      promises.push(inFlightStationLoads.get(id)!);
      continue;
    }

    const loadPromise = (async () => {
      try {
        const stationTimetables = await loadLineStationTimetableData(id);
        const line = LINES_REGISTRY[id];
        if (line) {
          line.stationTimetables = stationTimetables;
        }
        touchStationTimetableLRU(id);
      } catch (err) {
        console.error(`[TimetableLoader] Failed to load station timetables for line ${id}:`, err);
      } finally {
        inFlightStationLoads.delete(id);
      }
    })();

    inFlightStationLoads.set(id, loadPromise);
    promises.push(loadPromise);
  }

  await Promise.all(promises);
  notifyStationListeners();
}

/**
 * 指定された保持リストに含まれない路線のデータをメモリから解放する
 */
export function unloadUnusedLines(keepLineIds: LineId[]): number {
  const keepSet = new Set<string>(keepLineIds);
  let unloadedCount = 0;

  for (const id of Array.from(loadedLinesSet)) {
    if (keepSet.has(id) || inFlightLoads.has(`${id}:${activeDayMode}`)) continue;
    const line = LINES_REGISTRY[id as LineId];
    if (line) {
      line.globalTimetable = [];
      line.trackSegments = [];
    }
    compactGlobalTimetables.delete(id);
    loadedLinesSet.delete(id);
    loadedLineDayMode.delete(id);
    unloadedCount++;
  }

  let unloadedStationCount = 0;
  for (const id of Array.from(loadedStationTimetablesSet)) {
    if (keepSet.has(id) || inFlightStationLoads.has(id)) continue;
    const line = LINES_REGISTRY[id as LineId];
    if (line) {
      line.stationTimetables = { weekday: {}, holiday: {} };
    }
    loadedStationTimetablesSet.delete(id);
    unloadedStationCount++;
  }

  if (unloadedCount > 0) {
    invalidateGlobalTripMaps();
    invalidateTrackGeometryCache();
  }
  if (unloadedStationCount > 0) {
    notifyStationListeners();
  }
  return unloadedCount;
}

/**
 * 指定路線が現在のダイヤ種別向けにロード済みかどうか
 */
export function isLineLoaded(lineId: LineId): boolean {
  return isLineLoadedForCurrentMode(lineId);
}

/**
 * 指定路線の駅別時刻表がすでにロード済みかどうか
 */
export function isStationTimetableLoaded(lineId: LineId): boolean {
  return loadedStationTimetablesSet.has(lineId);
}

/**
 * 指定路線群が現在のダイヤ種別向けにすべてロード済みかどうか
 */
export function areAllLinesLoaded(lineIds: LineId[]): boolean {
  return lineIds.every((id) => isLineLoadedForCurrentMode(id));
}

/**
 * 現在ロード済みの全路線ID配列
 */
export function getLoadedLineIds(): LineId[] {
  return Array.from(loadedLinesSet) as LineId[];
}
