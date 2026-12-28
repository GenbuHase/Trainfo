import type { LineId, TimetableTrip, StationTimetableStore, TrackSegment } from '../types';
import { LINES_REGISTRY } from './linesRegistry';
import { invalidateGlobalTripMaps } from './timetableData';
import { invalidateTrackGeometryCache } from './trackGeometry';

export interface LineTimetableData {
  globalTimetable: TimetableTrip[];
  trackGeometry: TrackSegment[];
}

// 駅時刻表のオンデマンドLRUキャッシュ上限（100路線表示時に全路線の駅時刻表が常駐するのを防止）
const MAX_CACHED_STATION_TIMETABLES = 12;

// 各路線の JSON アセット URL をオンデマンドで取得する辞書（JSON 全文の JS トランスパイルを完全回避）
let globalTimetableUrls: Record<string, () => Promise<string>> | null = null;
let stationTimetableUrls: Record<string, () => Promise<string>> | null = null;
let trackGeometryUrls: Record<string, () => Promise<string>> | null = null;

try {
  globalTimetableUrls = import.meta.glob<string>('./lines/*/globalTimetable.json', {
    query: '?url',
    import: 'default',
  });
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
 * 指定された路線IDの走行ダイヤ・軌道ジオメトリ JSON をオンデマンドで読み込む
 * （stationTimetables.json はデータサイズが同等のため分離し、駅詳細・時刻表表示時に遅延ロードする）
 */
async function loadLineTimetableData(lineId: LineId): Promise<LineTimetableData> {
  const gKey = `./lines/${lineId}/globalTimetable.json`;
  const tKey = `./lines/${lineId}/trackGeometry.json`;

  if (
    globalTimetableUrls &&
    trackGeometryUrls &&
    globalTimetableUrls[gKey] &&
    trackGeometryUrls[tKey]
  ) {
    const [gUrl, tUrl] = await Promise.all([
      globalTimetableUrls[gKey](),
      trackGeometryUrls[tKey](),
    ]);

    const [gRes, tRes] = await Promise.all([
      fetch(gUrl),
      fetch(tUrl),
    ]);

    if (!gRes.ok || !tRes.ok) {
      throw new Error(`Failed to fetch timetable/geometry JSON for line ${lineId}: ${gRes.status} / ${tRes.status}`);
    }

    const [globalTimetable, trackGeometry] = await Promise.all([
      gRes.json() as Promise<TimetableTrip[]>,
      tRes.json() as Promise<TrackSegment[]>,
    ]);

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
    globalTimetable: JSON.parse(gRaw),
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
 * 指定された路線群の走行ダイヤ・軌道ジオメトリを非同期・オンデマンドでロード
 */
export async function loadLinesTimetables(lineIds: LineId[]): Promise<void> {
  const needed = lineIds.filter((id) => !loadedLinesSet.has(id) && Boolean(LINES_REGISTRY[id]));
  if (needed.length === 0) return;

  const promises: Promise<void>[] = [];

  for (const id of needed) {
    if (inFlightLoads.has(id)) {
      promises.push(inFlightLoads.get(id)!);
      continue;
    }

    const loadPromise = (async () => {
      try {
        const data = await loadLineTimetableData(id);
        const line = LINES_REGISTRY[id];
        if (line) {
          line.globalTimetable = data.globalTimetable;
          line.trackSegments = data.trackGeometry;
        }
        loadedLinesSet.add(id);
      } catch (err) {
        console.error(`[TimetableLoader] Failed to load timetable for line ${id}:`, err);
      } finally {
        inFlightLoads.delete(id);
      }
    })();

    inFlightLoads.set(id, loadPromise);
    promises.push(loadPromise);
  }

  await Promise.all(promises);
  notifyListeners();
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
    if (keepSet.has(id) || inFlightLoads.has(id)) continue;
    const line = LINES_REGISTRY[id as LineId];
    if (line) {
      line.globalTimetable = [];
      line.trackSegments = [];
    }
    loadedLinesSet.delete(id);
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
 * 指定路線がすでにロード済みかどうか
 */
export function isLineLoaded(lineId: LineId): boolean {
  return loadedLinesSet.has(lineId);
}

/**
 * 指定路線の駅別時刻表がすでにロード済みかどうか
 */
export function isStationTimetableLoaded(lineId: LineId): boolean {
  return loadedStationTimetablesSet.has(lineId);
}

/**
 * 指定路線群がすべてロード済みかどうか
 */
export function areAllLinesLoaded(lineIds: LineId[]): boolean {
  return lineIds.every((id) => loadedLinesSet.has(id));
}

/**
 * 現在ロード済みの全路線ID配列
 */
export function getLoadedLineIds(): LineId[] {
  return Array.from(loadedLinesSet) as LineId[];
}
