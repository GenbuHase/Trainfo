import type { StationStopTime, TimetableTrip } from '../types';

/**
 * 省メモリ配信用の停車駅タプル形式（JSONで人間が読める形式を維持）
 * [stationId, rawArrSec, rawDepSec, isPassing?(0|1), trainNumber?]
 * - rawArrSec / rawDepSec は 'HH:MM:SS' をそのまま秒数化した整数（未設定時は -1）
 * - 元文字列との完全可逆性を保つため、24時以降（24:00:00〜）もそのまま保持する
 */
export type CompactStop =
  | [string, number, number]
  | [string, number, number, 0 | 1]
  | [string, number, number, 0 | 1, string];

export type AnyTimetableStop = StationStopTime | CompactStop;

export type CompactTimetableTrip = Omit<TimetableTrip, 'stops'> & {
  stops: CompactStop[];
};

/**
 * 路線単位で全トリップの停車駅を1本の Int32Array に詰めたプール。
 * 1駅停 = 4 × Int32 (16 byte): [stationIdx, rawArrSec, rawDepSec, isPassing(0|1)]
 * TypedArray の中身は GC スキャン対象外のため、大規模表示時のメモリ・GC負荷を大幅に削減する。
 */
export interface StopPool {
  stationDict: string[];
  data: Int32Array;
}

export const STOP_STRIDE = 4;

/**
 * メモリ常駐用のパック済みトリップ（stops 配列を持たず stopPool を参照）
 * 途中駅で trainNumber が設定される希少ケースのみ stopTrainNumbers に分離保持する。
 */
export type PackedTimetableTrip = Omit<TimetableTrip, 'stops'> & {
  stopPool: StopPool;
  stopOffset: number;
  stopCount: number;
  stopTrainNumbers?: Record<number, string>;
};

export type AnyTimetableTrip = TimetableTrip | CompactTimetableTrip | PackedTimetableTrip;

export function isCompactStop(stop: AnyTimetableStop): stop is CompactStop {
  return Array.isArray(stop);
}

export function isPackedTrip(trip: AnyTimetableTrip): trip is PackedTimetableTrip {
  return 'stopPool' in trip && trip.stopPool !== undefined;
}

/**
 * 'HH:MM:SS'（または 'HH:MM'）を日跨ぎ補正なしの生秒数へ変換する。空文字・不正値は -1。
 */
export function clockStringToRawSec(timeStr?: string): number {
  if (!timeStr) return -1;
  const parts = timeStr.split(':');
  if (parts.length < 2) return -1;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  const s = parts.length >= 3 ? Number(parts[2]) : 0;
  if (!Number.isFinite(h) || !Number.isFinite(m) || !Number.isFinite(s)) return -1;
  return h * 3600 + m * 60 + s;
}

/**
 * 生秒数を 'HH:MM:SS' 形式の文字列へ完全可逆で復元する。負値は空文字。
 */
export function rawSecToClockString(rawSec: number): string {
  if (!Number.isFinite(rawSec) || rawSec < 0) return '';
  const total = Math.floor(rawSec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * 生秒数を timeStringToSeconds と同一のシミュレーション用秒数（0〜3時台は +86400）に正規化する。
 */
export function rawSecToNormalizedSec(rawSec: number): number {
  if (!Number.isFinite(rawSec) || rawSec < 0) return 0;
  return rawSec < 4 * 3600 ? rawSec + 86400 : rawSec;
}

/**
 * 1路線分の CompactTimetableTrip[] を、路線共有の Int32Array プール（StopPool）を持つ
 * PackedTimetableTrip[] に詰め替える。元配列・小配列は呼び出し元から手放すことでGC回収される。
 */
export function packLineTimetable(trips: CompactTimetableTrip[]): PackedTimetableTrip[] {
  let totalStops = 0;
  for (let i = 0; i < trips.length; i++) {
    totalStops += trips[i].stops.length;
  }

  const stationDict: string[] = [];
  const stationIdxMap = new Map<string, number>();
  const data = new Int32Array(totalStops * STOP_STRIDE);
  const stopPool: StopPool = { stationDict, data };

  const packed: PackedTimetableTrip[] = new Array(trips.length);
  let cursorStop = 0;

  for (let i = 0; i < trips.length; i++) {
    const trip = trips[i];
    const rawStops = trip.stops;
    const stopCount = rawStops.length;
    const stopOffset = cursorStop;
    let stopTrainNumbers: Record<number, string> | undefined;

    for (let j = 0; j < stopCount; j++) {
      const s = rawStops[j];
      const stId = s[0];
      let stIdx = stationIdxMap.get(stId);
      if (stIdx === undefined) {
        stIdx = stationDict.length;
        stationIdxMap.set(stId, stIdx);
        stationDict.push(stId);
      }
      const base = (cursorStop + j) * STOP_STRIDE;
      data[base] = stIdx;
      data[base + 1] = s[1];
      data[base + 2] = s[2];
      data[base + 3] = s[3] === 1 ? 1 : 0;
      if (s[4] !== undefined) {
        if (!stopTrainNumbers) {
          stopTrainNumbers = {};
        }
        stopTrainNumbers[j] = s[4];
      }
    }

    cursorStop += stopCount;

    const { stops: _unusedStops, ...rest } = trip;
    void _unusedStops;
    const entry: PackedTimetableTrip = {
      ...rest,
      stopPool,
      stopOffset,
      stopCount,
    };
    if (stopTrainNumbers) {
      entry.stopTrainNumbers = stopTrainNumbers;
    }
    packed[i] = entry;
  }

  return packed;
}

// ---------- トリップ共通アクセサ（Packed / Compact / 通常 すべてに対応） ----------

export function getTripStopCount(trip: AnyTimetableTrip): number {
  return isPackedTrip(trip) ? trip.stopCount : trip.stops.length;
}

export function getTripStopStationId(trip: AnyTimetableTrip, idx: number): string {
  if (isPackedTrip(trip)) {
    const base = (trip.stopOffset + idx) * STOP_STRIDE;
    return trip.stopPool.stationDict[trip.stopPool.data[base]];
  }
  const s = trip.stops[idx];
  return isCompactStop(s) ? s[0] : s.stationId;
}

export function getTripStopArrSec(trip: AnyTimetableTrip, idx: number): number {
  if (isPackedTrip(trip)) {
    const base = (trip.stopOffset + idx) * STOP_STRIDE;
    return rawSecToNormalizedSec(trip.stopPool.data[base + 1]);
  }
  const s = trip.stops[idx];
  return isCompactStop(s)
    ? rawSecToNormalizedSec(s[1])
    : rawSecToNormalizedSec(clockStringToRawSec(s.arrivalTime));
}

export function getTripStopDepSec(trip: AnyTimetableTrip, idx: number): number {
  if (isPackedTrip(trip)) {
    const base = (trip.stopOffset + idx) * STOP_STRIDE;
    return rawSecToNormalizedSec(trip.stopPool.data[base + 2]);
  }
  const s = trip.stops[idx];
  return isCompactStop(s)
    ? rawSecToNormalizedSec(s[2])
    : rawSecToNormalizedSec(clockStringToRawSec(s.departureTime));
}

export function getTripStopArrTimeString(trip: AnyTimetableTrip, idx: number): string {
  if (isPackedTrip(trip)) {
    const base = (trip.stopOffset + idx) * STOP_STRIDE;
    return rawSecToClockString(trip.stopPool.data[base + 1]);
  }
  const s = trip.stops[idx];
  return isCompactStop(s) ? rawSecToClockString(s[1]) : s.arrivalTime;
}

export function getTripStopDepTimeString(trip: AnyTimetableTrip, idx: number): string {
  if (isPackedTrip(trip)) {
    const base = (trip.stopOffset + idx) * STOP_STRIDE;
    return rawSecToClockString(trip.stopPool.data[base + 2]);
  }
  const s = trip.stops[idx];
  return isCompactStop(s) ? rawSecToClockString(s[2]) : s.departureTime;
}

export function getTripStopIsPassing(trip: AnyTimetableTrip, idx: number): boolean {
  if (isPackedTrip(trip)) {
    const base = (trip.stopOffset + idx) * STOP_STRIDE;
    return trip.stopPool.data[base + 3] === 1;
  }
  const s = trip.stops[idx];
  return isCompactStop(s) ? s[3] === 1 : Boolean(s.isPassing);
}

export function getTripStopTrainNumber(trip: AnyTimetableTrip, idx: number): string | undefined {
  if (isPackedTrip(trip)) {
    return trip.stopTrainNumbers?.[idx];
  }
  const s = trip.stops[idx];
  return isCompactStop(s) ? s[4] : s.trainNumber;
}

export function tripFindStopIndex(trip: AnyTimetableTrip, stationId: string): number {
  const count = getTripStopCount(trip);
  if (isPackedTrip(trip)) {
    const { stationDict, data } = trip.stopPool;
    const offset = trip.stopOffset;
    for (let i = 0; i < count; i++) {
      if (stationDict[data[(offset + i) * STOP_STRIDE]] === stationId) {
        return i;
      }
    }
    return -1;
  }
  for (let i = 0; i < count; i++) {
    if (getTripStopStationId(trip, i) === stationId) {
      return i;
    }
  }
  return -1;
}

/**
 * トリップの全停車駅を StationStopTime[] に展開（走行中・選択中・直通チェーン表示時のみ使用）
 */
export function expandTripStops(trip: AnyTimetableTrip): StationStopTime[] {
  if (isPackedTrip(trip)) {
    const { stationDict, data } = trip.stopPool;
    const offset = trip.stopOffset;
    const count = trip.stopCount;
    const trainNumbers = trip.stopTrainNumbers;
    const result: StationStopTime[] = new Array(count);
    for (let i = 0; i < count; i++) {
      const base = (offset + i) * STOP_STRIDE;
      const expanded: StationStopTime = {
        stationId: stationDict[data[base]],
        arrivalTime: rawSecToClockString(data[base + 1]),
        departureTime: rawSecToClockString(data[base + 2]),
      };
      if (data[base + 3] === 1) {
        expanded.isPassing = true;
      }
      const tn = trainNumbers?.[i];
      if (tn !== undefined) {
        expanded.trainNumber = tn;
      }
      result[i] = expanded;
    }
    return result;
  }
  return expandStops(trip.stops);
}

export function expandStop(stop: AnyTimetableStop): StationStopTime {
  if (!isCompactStop(stop)) {
    return stop;
  }
  const expanded: StationStopTime = {
    stationId: stop[0],
    arrivalTime: rawSecToClockString(stop[1]),
    departureTime: rawSecToClockString(stop[2]),
  };
  if (stop[3] === 1) {
    expanded.isPassing = true;
  }
  if (stop[4] !== undefined) {
    expanded.trainNumber = stop[4];
  }
  return expanded;
}

export function expandStops(stops: readonly AnyTimetableStop[]): StationStopTime[] {
  if (stops.length === 0) return [];
  if (!isCompactStop(stops[0])) {
    return stops as StationStopTime[];
  }
  const result: StationStopTime[] = new Array(stops.length);
  for (let i = 0; i < stops.length; i++) {
    result[i] = expandStop(stops[i]);
  }
  return result;
}

/**
 * AnyTimetableTrip を必要に応じて TimetableTrip（stops展開済み）へ変換
 */
export function expandTrip(trip: AnyTimetableTrip): TimetableTrip {
  if (isPackedTrip(trip)) {
    const { stopPool: _p, stopOffset: _o, stopCount: _c, stopTrainNumbers: _t, ...rest } = trip;
    void _p;
    void _o;
    void _c;
    void _t;
    return {
      ...rest,
      stops: expandTripStops(trip),
    };
  }
  const stops = trip.stops;
  if (stops.length === 0 || !isCompactStop(stops[0])) {
    return trip as TimetableTrip;
  }
  return {
    ...trip,
    stops: expandStops(stops),
  };
}
