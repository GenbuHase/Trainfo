import type { StationStopTime, TimetableTrip } from '../types';

/**
 * 省メモリ配信・保持用の停車駅タプル形式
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

export type AnyTimetableTrip = TimetableTrip | CompactTimetableTrip;

export function isCompactStop(stop: AnyTimetableStop): stop is CompactStop {
  return Array.isArray(stop);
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

export function getStopStationId(stop: AnyTimetableStop): string {
  return isCompactStop(stop) ? stop[0] : stop.stationId;
}

export function getStopIsPassing(stop: AnyTimetableStop): boolean {
  return isCompactStop(stop) ? stop[3] === 1 : Boolean(stop.isPassing);
}

export function getStopArrSec(stop: AnyTimetableStop): number {
  if (isCompactStop(stop)) {
    return rawSecToNormalizedSec(stop[1]);
  }
  return rawSecToNormalizedSec(clockStringToRawSec(stop.arrivalTime));
}

export function getStopDepSec(stop: AnyTimetableStop): number {
  if (isCompactStop(stop)) {
    return rawSecToNormalizedSec(stop[2]);
  }
  return rawSecToNormalizedSec(clockStringToRawSec(stop.departureTime));
}

export function getStopArrTimeString(stop: AnyTimetableStop): string {
  return isCompactStop(stop) ? rawSecToClockString(stop[1]) : stop.arrivalTime;
}

export function getStopDepTimeString(stop: AnyTimetableStop): string {
  return isCompactStop(stop) ? rawSecToClockString(stop[2]) : stop.departureTime;
}

export function getStopTrainNumber(stop: AnyTimetableStop): string | undefined {
  return isCompactStop(stop) ? stop[4] : stop.trainNumber;
}

/**
 * StationStopTime を CompactStop タプルへ変換
 */
export function compactStop(stop: StationStopTime): CompactStop {
  const arrSec = clockStringToRawSec(stop.arrivalTime);
  const depSec = clockStringToRawSec(stop.departureTime);
  const isPassing: 0 | 1 = stop.isPassing ? 1 : 0;
  if (stop.trainNumber) {
    return [stop.stationId, arrSec, depSec, isPassing, stop.trainNumber];
  }
  if (isPassing === 1) {
    return [stop.stationId, arrSec, depSec, 1];
  }
  return [stop.stationId, arrSec, depSec];
}

/**
 * CompactStop タプルを StationStopTime へ展開（走行中列車・詳細表示時にのみ使用）
 */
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
  const stops = trip.stops;
  if (stops.length === 0 || !isCompactStop(stops[0])) {
    return trip as TimetableTrip;
  }
  return {
    ...trip,
    stops: expandStops(stops),
  };
}
