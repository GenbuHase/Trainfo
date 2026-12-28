// リアルタイム列車位置計算シミュレーションエンジン
import type { ActiveTrain, TimetableTrip, LineId } from '../types';
import { STATION_MAP } from '../data/stations';
import {
  interpolateTrackPosition,
  calculateHeading,
  calculateDistanceKm,
  getTrackDistanceKm,
} from '../data/trackGeometry';
import {
  formatTrainNumber,
  getGlobalTripMap,
} from '../data/timetableData';
import { getCombinedCompactTimetable } from '../data/timetableLoader';
import {
  type AnyTimetableTrip,
  expandStops,
  getStopStationId,
  getStopArrSec,
  getStopDepSec,
  getStopIsPassing,
  getStopArrTimeString,
  getStopDepTimeString,
} from '../utils/compactTimetable';
import { getRealCurrentSeconds } from '../utils/timeUtils';

export { getRealCurrentSeconds };


export interface SimulationState {
  currentSec: number;        // シミュレーション時刻（秒）0〜86399
  isPlaying: boolean;        // 再生中フラグ
  speedMultiplier: number;   // 再生倍速 (1, 2, 5, 10, 30, 60, 120, 300, 600, 1200, 1800, 3600)
  isHoliday: boolean;        // 平日/土休日
  globalDelayMinutes: number;// 全体遅延シミュレーション(分)
  randomDelays: Record<string, number>; // 個別列車の遅延
  incidentMessage?: string;  // 運行情報メッセージ
  selectedLineIds?: LineId[];// 表示・シミュレーション対象の路線IDリスト
}

/**
 * 現在走行中の駅位置に応じた列車番号および種別・両数を動的に解決
 * - 区間別列車番号（trainNumberSections）が存在する場合、現在の駅位置に応じた番号を返却
 * - 併結運転（coupling）の場合、併結区間内であれば相手編成の番号を "+" で結合
 */
export function resolveActiveTrainInfo(
  trip: AnyTimetableTrip,
  currentStationId?: string,
  nextStationId?: string
): {
  trainId: string;
  trainNumber?: string;
  trainName?: string;
  trainType: TimetableTrip['trainType'];
  customTrainType?: TimetableTrip['customTrainType'];
  isTestTrain?: boolean;
  cars: number;
  isCoupledActive: boolean;
  totalCars?: number;
  customDestination?: string;
} {
  const trainId = trip.trainId || trip.trainNumber || (trip.tripId ? trip.tripId.split('_').pop() || '' : '');
  let resolvedNumber = trip.trainNumber;
  let resolvedType = trip.trainType;
  let isCoupledActive = false;
  let totalCars = trip.cars;
  let resolvedCustomDest = trip.customDestination;

  // 1. 区間別列車番号（trainNumberSections）の解決
  if (trip.trainNumberSections && trip.trainNumberSections.length > 0 && currentStationId) {
    const stopIndex = trip.stops.findIndex((s) => getStopStationId(s) === currentStationId);
    if (stopIndex !== -1) {
      for (const sec of trip.trainNumberSections) {
        const secStartIndex = trip.stops.findIndex((s) => getStopStationId(s) === sec.fromStationId);
        if (secStartIndex !== -1 && stopIndex >= secStartIndex) {
          resolvedNumber = sec.trainNumber;
          if (sec.trainType) {
            resolvedType = sec.trainType;
          }
        }
      }
    }
  }

  // 2. 併結運転（coupling）の解決
  if (trip.coupling && currentStationId) {
    const fromIdx = trip.stops.findIndex((s) => getStopStationId(s) === trip.coupling!.fromStationId);
    const toIdx = trip.stops.findIndex((s) => getStopStationId(s) === trip.coupling!.toStationId);
    const curIdx = trip.stops.findIndex((s) => getStopStationId(s) === currentStationId);

    if (fromIdx !== -1 && toIdx !== -1 && curIdx !== -1) {
      const minIdx = Math.min(fromIdx, toIdx);
      const maxIdx = Math.max(fromIdx, toIdx);

      // 併結有効区間の判定:
      // minIdx <= curIdx < maxIdx の場合、走行中（解結駅 maxIdx へ向かう区間を含む）および途中停車中は併結走行中
      // 解結駅（maxIdx）に到着・停車した時点、または解結駅より先へ走行している場合は原則として解結済み
      // ただし直通先（throughTripId）へ併結が継続している場合（直通先トリップも coupling を持つ場合）のみ、解結駅停車中も併結状態を維持
      let inCoupledRange = false;
      if (curIdx < minIdx) {
        inCoupledRange = false;
      } else if (curIdx < maxIdx) {
        // 併結開始駅から解結駅の手前まで（新花巻〜盛岡間など、次の駅が解結駅 maxIdx であっても走行中は併結中）
        inCoupledRange = true;
      } else if (curIdx === maxIdx) {
        // 解結駅に到着・停車中、または解結駅を出発後
        const isRunningBeyond = nextStationId
          ? trip.stops.findIndex((s) => getStopStationId(s) === nextStationId) > maxIdx
          : false;

        if (isRunningBeyond) {
          inCoupledRange = false;
        } else {
          // 解結駅停車中: 直通先でも併結が継続しているか判定
          let nextHasCoupling = false;
          if (trip.throughTripId) {
            const tripMap = getGlobalTripMap();
            const nextTrip = tripMap.get(trip.throughTripId);
            nextHasCoupling = Boolean(nextTrip?.coupling);
          }
          inCoupledRange = nextHasCoupling;
        }
      } else {
        inCoupledRange = false;
      }

      if (inCoupledRange) {
        isCoupledActive = true;
        totalCars = trip.cars + (trip.coupling.coupledCars || 0);
        if (resolvedNumber && trip.coupling.coupledTrainNumber) {
          if (!resolvedNumber.includes(trip.coupling.coupledTrainNumber)) {
            resolvedNumber = `${resolvedNumber} + ${trip.coupling.coupledTrainNumber}`;
          }
        }
        if (trip.coupling.coupledDestination && resolvedCustomDest) {
          if (!resolvedCustomDest.includes(trip.coupling.coupledDestination)) {
            resolvedCustomDest =
              trip.coupling.role === 'SECONDARY'
                ? `${trip.coupling.coupledDestination}・${resolvedCustomDest}`
                : `${resolvedCustomDest}・${trip.coupling.coupledDestination}`;
          }
        }
      } else {
        // 単独運行時（解結後または併結前）: 相手列車の行先や列車番号が混入していれば除去して自列車本来の単独行先に戻す
        if (trip.coupling!.coupledDestination && resolvedCustomDest) {
          const parts = resolvedCustomDest.split(/[・/]/).map((p) => p.trim());
          if (parts.length > 1 && parts.includes(trip.coupling!.coupledDestination)) {
            const filtered = parts.filter((p) => p !== trip.coupling!.coupledDestination);
            if (filtered.length > 0) {
              resolvedCustomDest = filtered.join('・');
            }
          }
        }
        if (trip.coupling!.coupledTrainNumber && resolvedNumber) {
          const parts = resolvedNumber.split('+').map((p) => p.trim());
          if (parts.length > 1 && parts.includes(trip.coupling!.coupledTrainNumber)) {
            const filtered = parts.filter((p) => p !== trip.coupling!.coupledTrainNumber);
            if (filtered.length > 0) {
              resolvedNumber = filtered.join(' + ');
            }
          }
        }
      }
    }
  }

  return {
    trainId,
    trainNumber: resolvedNumber,
    trainName: trip.trainName,
    trainType: resolvedType,
    customTrainType: trip.customTrainType,
    isTestTrain: Boolean(trip.isTestTrain || trip.tripId?.startsWith('TEST_')),
    cars: isCoupledActive ? totalCars : trip.cars,
    isCoupledActive,
    totalCars: isCoupledActive ? totalCars : undefined,
    customDestination: resolvedCustomDest,
  };
}

/**
 * 2つの駅IDが同一の物理駅（または境界接続駅）かどうかを判定
 */
export function isSamePhysicalStation(idA?: string, idB?: string): boolean {
  if (!idA || !idB) return false;
  if (idA === idB) return true;
  const stA = STATION_MAP.get(idA);
  const stB = STATION_MAP.get(idB);
  if (!stA || !stB) return false;
  if (stA.name === stB.name) return true;
  return calculateDistanceKm(stA.lat, stA.lng, stB.lat, stB.lng) <= 0.5;
}

/**
 * スムーズステップ関数 (Hermite interpolation)
 * 入力 x: 0.0〜1.0 -> 出力 0.0〜1.0 (端点での微分係数 0)
 */
function smoothstep(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}

/**
 * 駅間走行中の進行割合（progress）に応じた動的瞬時速度 (km/h) を計算
 * - 発車時の滑らかな加速（0 -> 巡航速度）
 * - 巡航区間
 * - 停車前の滑らかな減速（巡航速度 -> 0）
 * - 通過駅（isPassing: true）では減速せず巡航速度を維持
 * - 所要時間 0 秒や負の値・NaN・Infinity を防護
 */
export function calculateDynamicSpeed({
  progress,
  avgSpeedKmh,
  isDepPassing = false,
  isArrPassing = false,
  durationSec,
}: {
  progress: number;
  avgSpeedKmh: number;
  isDepPassing?: boolean;
  isArrPassing?: boolean;
  durationSec?: number;
}): number {
  // ゼロ除算・非有限数（Infinity / NaN）・負値の防止ガード
  if (!Number.isFinite(avgSpeedKmh) || avgSpeedKmh <= 0) {
    return 0;
  }

  // 加減速区間の進捗割合（短距離は最大25%、長距離駅間は加減速時間上限35秒に基づき比率を抑制）
  const maxPhaseRatio =
    durationSec !== undefined && Number.isFinite(durationSec) && durationSec > 0
      ? Math.min(0.25, 35 / durationSec)
      : 0.25;
  const pAccel = isDepPassing ? 0 : maxPhaseRatio;
  const pDecel = isArrPassing ? 0 : maxPhaseRatio;

  // 平均速度係数: 加減速中の平均係数は 0.5（smoothstepの積分特性）
  const avgFactor = 1 - 0.5 * pAccel - 0.5 * pDecel;
  const cruiseSpeed = avgFactor > 0 ? avgSpeedKmh / avgFactor : avgSpeedKmh;

  if (!Number.isFinite(cruiseSpeed) || cruiseSpeed <= 0) {
    return 0;
  }

  let factor = 1.0;
  if (pAccel > 0 && progress < pAccel) {
    factor = smoothstep(progress / pAccel);
  } else if (pDecel > 0 && progress > 1 - pDecel) {
    factor = smoothstep((1 - progress) / pDecel);
  }

  // 走行中（RUNNING）の瞬間速度
  let speed = cruiseSpeed * factor;

  // 走行中は最低でも 5 km/h を下限とし、発車直後や停止直前にも「走行中」の動きを表現
  speed = Math.max(5, speed);

  return Math.round(speed * 10) / 10;
}



interface CachedTripBounds {
  stopCount: number;
  tripStartSec: number;
  tripEndSec: number;
}

// トリップごとの運行開始/終了時刻のみをキャッシュ（32万個の {arrSec, depSec} 配列保持を廃止して約15MB削減）。
// WeakMap のため、未使用路線のアンロード時は自動的にGC解放される。
const TRIP_BOUNDS_CACHE = new WeakMap<AnyTimetableTrip, CachedTripBounds>();

function computeNormalizedStopSec(
  arrRaw: number,
  depRaw: number,
  prevStopSec: number,
  dayOffset: number
): { arrSec: number; depSec: number; nextDayOffset: number } {
  let nextDayOffset = dayOffset;
  let arrSec = arrRaw + nextDayOffset;
  let depSec = depRaw + nextDayOffset;

  // 正当な日跨ぎ（深夜24〜27時台から早朝4時台以降への跨ぎ等）の場合のみ +86400
  if (prevStopSec >= 0 && prevStopSec - arrSec > 12 * 3600) {
    nextDayOffset += 86400;
    arrSec += 86400;
    depSec += 86400;
  } else if (prevStopSec >= 0 && arrSec < prevStopSec) {
    // 微小な時刻逆転（データ誤差・直通接続ズレ等）の場合は日跨ぎ（+24時間）と誤認させず前駅時刻でクランプ
    arrSec = prevStopSec;
    if (depSec < arrSec) {
      depSec = arrSec;
    }
  }

  if (depSec < arrSec) {
    depSec = arrSec;
  }

  return { arrSec, depSec, nextDayOffset };
}

function getCachedTripBounds(trip: AnyTimetableTrip): CachedTripBounds {
  const cached = TRIP_BOUNDS_CACHE.get(trip);
  if (cached && cached.stopCount === trip.stops.length) {
    return cached;
  }

  let prevStopSec = -1;
  let dayOffset = 0;
  let firstArr = 0;
  let firstDep = 0;
  let lastArr = 0;
  let lastDep = 0;

  for (let i = 0; i < trip.stops.length; i++) {
    const s = trip.stops[i];
    const norm = computeNormalizedStopSec(getStopArrSec(s), getStopDepSec(s), prevStopSec, dayOffset);
    dayOffset = norm.nextDayOffset;
    prevStopSec = norm.depSec;
    if (i === 0) {
      firstArr = norm.arrSec;
      firstDep = norm.depSec;
    }
    if (i === trip.stops.length - 1) {
      lastArr = norm.arrSec;
      lastDep = norm.depSec;
    }
  }

  const tripStartSec = Math.min(firstArr, firstDep);
  const tripEndSec = lastDep || lastArr;
  const entry: CachedTripBounds = {
    stopCount: trip.stops.length,
    tripStartSec,
    tripEndSec,
  };
  TRIP_BOUNDS_CACHE.set(trip, entry);
  return entry;
}

// 指定時刻における走行中の全列車を算出
export function calculateActiveTrains(
  simState: SimulationState,
  customTimetable?: AnyTimetableTrip[]
): ActiveTrain[] {
  const timetable = customTimetable || getCombinedCompactTimetable(simState.selectedLineIds);
  const currentSec = simState.currentSec;
  const isHoliday = simState.isHoliday;
  const selectedLineIdSet = simState.selectedLineIds ? new Set<LineId>(simState.selectedLineIds) : null;
  const activeTrains: ActiveTrain[] = [];

  for (const trip of timetable) {
    if (trip.isHoliday !== isHoliday) continue;
    if (trip.stops.length < 2) continue;

    const lineId: LineId = trip.lineId;
    if (selectedLineIdSet && !selectedLineIdSet.has(lineId)) {
      continue;
    }

    const trainDelay =
      (simState.randomDelays[trip.tripId] || 0) + simState.globalDelayMinutes;
    const adjustedCurrentSec = currentSec - trainDelay * 60;

    const { tripStartSec, tripEndSec } = getCachedTripBounds(trip);

    // 現在時刻 adjustedCurrentSec をトリップの時間軸に合わせる
    // トリップが深夜〜翌朝に跨がる場合（tripEndSec >= 86400）、adjustedCurrentSec が朝方（< 12:00）なら +86400 して比較
    let checkSec = adjustedCurrentSec;
    if (tripStartSec >= 20 * 3600 || tripEndSec >= 86400) {
      if (checkSec < 12 * 3600 && checkSec + 86400 <= tripEndSec + 3600) {
        checkSec += 86400;
      }
    }

    // 運行時間帯外ならスキップ
    if (checkSec < tripStartSec || checkSec > tripEndSec) {
      continue;
    }

    // 運行時間帯内のトリップのみ、配列を作らず単調増加時刻をその場で算出して精査
    const stops = trip.stops;
    let prevStopSec = -1;
    let dayOffset = 0;
    let curNorm = computeNormalizedStopSec(
      getStopArrSec(stops[0]),
      getStopDepSec(stops[0]),
      prevStopSec,
      dayOffset
    );
    prevStopSec = curNorm.depSec;
    dayOffset = curNorm.nextDayOffset;

    for (let i = 0; i < stops.length; i++) {
      const curStop = stops[i];
      const curStopId = getStopStationId(curStop);
      const curArrSec = curNorm.arrSec;
      const curDepSec = curNorm.depSec;

      const nextStop = i < stops.length - 1 ? stops[i + 1] : undefined;
      const nextNorm = nextStop
        ? computeNormalizedStopSec(
            getStopArrSec(nextStop),
            getStopDepSec(nextStop),
            prevStopSec,
            dayOffset
          )
        : undefined;

      const stObj = STATION_MAP.get(curStopId);
      if (!stObj) {
        if (nextNorm) {
          curNorm = nextNorm;
          prevStopSec = nextNorm.depSec;
          dayOffset = nextNorm.nextDayOffset;
        }
        continue;
      }

      // 1. 駅停車中（または通過駅での通過中）の判定
      if (checkSec >= curArrSec && checkSec <= curDepSec) {
        let heading = 0;
        const nextStopId = nextStop ? getStopStationId(nextStop) : curStopId;
        if (nextStop) {
          // これから進む実線路の向き（発車時の進行方向）に同期させることで発車時の角度跳ねを防止
          const trackPos = interpolateTrackPosition(curStopId, nextStopId, 0, trip.direction);
          heading = trackPos.heading;
          if (heading === 0) {
            const nextSt = STATION_MAP.get(nextStopId);
            if (nextSt) {
              heading = calculateHeading(stObj.lat, stObj.lng, nextSt.lat, nextSt.lng);
            }
          }
        } else {
          // 終着駅では入線時の線路進入角度を維持
          const prevStop = stops[i - 1];
          if (prevStop) {
            const prevStopId = getStopStationId(prevStop);
            const trackPos = interpolateTrackPosition(prevStopId, curStopId, 1, trip.direction);
            heading = trackPos.heading;
            if (heading === 0) {
              const prevSt = STATION_MAP.get(prevStopId);
              if (prevSt) {
                heading = calculateHeading(prevSt.lat, prevSt.lng, stObj.lat, stObj.lng);
              }
            }
          }
        }

        let nextStopStationId = curStopId;
        for (let k = i + 1; k < stops.length; k++) {
          if (!getStopIsPassing(stops[k])) {
            nextStopStationId = getStopStationId(stops[k]);
            break;
          }
        }
        const trainInfo = resolveActiveTrainInfo(trip, curStopId);

        const stopCoord = (trip.direction === 'inbound' ? stObj.platformCoordinates?.inbound : stObj.platformCoordinates?.outbound) ?? stObj;

        activeTrains.push({
          tripId: trip.tripId,
          lineId,
          trainId: trainInfo.trainId,
          trainNumber: trainInfo.trainNumber,
          trainName: trainInfo.trainName,
          trainNumberSections: trip.trainNumberSections,
          coupling: trip.coupling,
          isCoupledActive: trainInfo.isCoupledActive,
          totalCars: trainInfo.totalCars,
          trainType: trainInfo.trainType,
          customTrainType: trainInfo.customTrainType,
          isTestTrain: trainInfo.isTestTrain,
          direction: trip.direction,
          originStationId: trip.originStationId,
          destinationStationId: trip.destinationStationId,
          customOrigin: trip.customOrigin,
          customDestination: trainInfo.customDestination,
          throughTripId: trip.throughTripId,
          throughLineId: trip.throughLineId,
          prevTripId: trip.prevTripId,
          prevLineId: trip.prevLineId,
          cars: trainInfo.cars,
          status: 'STOPPING',
          currentLat: stopCoord.lat,
          currentLng: stopCoord.lng,
          heading,
          currentStationId: curStopId,
          nextStationId: nextStopId,
          nextStopStationId,
          progressPercent: 0,
          speedKmh: 0,
          delayMinutes: trainDelay,
          departureTime: getStopDepTimeString(curStop),
          arrivalTimeNext: nextStop ? getStopArrTimeString(nextStop) : getStopArrTimeString(curStop),
          stops: expandStops(stops),
        });
        break;
      }

      // 2. 駅間走行中の判定
      if (nextStop && nextNorm) {
        const nextStopId = getStopStationId(nextStop);
        const nextArrSec = nextNorm.arrSec;

        if (checkSec > curDepSec && checkSec < nextArrSec) {
          const totalDuration = nextArrSec - curDepSec;
          const elapsed = checkSec - curDepSec;
          const progress = totalDuration > 0 ? elapsed / totalDuration : 0;

          // 線路ポリラインに沿った座標・方位角の精密補間
          const interpolated = interpolateTrackPosition(
            curStopId,
            nextStopId,
            progress,
            trip.direction
          );

          // 速度計算 (km/h)
          const stNextObj = STATION_MAP.get(nextStopId);
          let avgSpeedKmh = 70;
          if (stObj && stNextObj && totalDuration > 0) {
            const trackDistKm = getTrackDistanceKm(curStopId, nextStopId, trip.direction);
            const dist = trackDistKm !== null
              ? trackDistKm
              : calculateDistanceKm(stObj.lat, stObj.lng, stNextObj.lat, stNextObj.lng);
            const calculated = dist / (totalDuration / 3600);
            if (Number.isFinite(calculated) && calculated > 0) {
              avgSpeedKmh = calculated;
            }
          }

          let nextStopStationId = nextStopId;
          for (let k = i + 1; k < stops.length; k++) {
            if (!getStopIsPassing(stops[k])) {
              nextStopStationId = getStopStationId(stops[k]);
              break;
            }
          }
          const trainInfo = resolveActiveTrainInfo(trip, curStopId, nextStopId);

          const dynamicSpeedKmh = calculateDynamicSpeed({
            progress,
            avgSpeedKmh,
            isDepPassing: getStopIsPassing(curStop),
            isArrPassing: getStopIsPassing(nextStop),
            durationSec: totalDuration,
          });


          activeTrains.push({
            tripId: trip.tripId,
            lineId,
            trainId: trainInfo.trainId,
            trainNumber: trainInfo.trainNumber,
            trainName: trainInfo.trainName,
            trainNumberSections: trip.trainNumberSections,
            coupling: trip.coupling,
            isCoupledActive: trainInfo.isCoupledActive,
            totalCars: trainInfo.totalCars,
            trainType: trainInfo.trainType,
            customTrainType: trainInfo.customTrainType,
            isTestTrain: trainInfo.isTestTrain,
            direction: trip.direction,
            originStationId: trip.originStationId,
            destinationStationId: trip.destinationStationId,
            customOrigin: trip.customOrigin,
            customDestination: trainInfo.customDestination,
            throughTripId: trip.throughTripId,
            throughLineId: trip.throughLineId,
            prevTripId: trip.prevTripId,
            prevLineId: trip.prevLineId,
            cars: trainInfo.cars,
            status: 'RUNNING',
            currentLat: interpolated.lat,
            currentLng: interpolated.lng,
            heading: interpolated.heading,
            currentStationId: curStopId,
            nextStationId: nextStopId,
            nextStopStationId,
            progressPercent: progress,
            speedKmh: dynamicSpeedKmh,
            delayMinutes: trainDelay,
            departureTime: getStopDepTimeString(curStop),
            arrivalTimeNext: getStopArrTimeString(nextStop),
            stops: expandStops(stops),
          });
          break;
        }

        curNorm = nextNorm;
        prevStopSec = nextNorm.depSec;
        dayOffset = nextNorm.nextDayOffset;
      }
    }
  }

  // 1. 併結運転中の従属編成（SECONDARY）のマップピン重複描画を排除
  const coupledFilteredTrains = activeTrains.filter((train) => {
    if (train.isCoupledActive && train.coupling?.role === 'SECONDARY') {
      return false;
    }
    return true;
  });


  // 2. 複数路線選択時の直通列車（むさしの号等）の重複排除
  // 同一列車番号（またはtrainId）かつ共通駅を持つ列車が存在する場合、より停車駅数の多い（全区間通しの）列車を優先
  // （全列車総当たりの O(n^2) を避けるため、直通ペア・列車番号ごとにインデックス化して高速化）
  const trainByTripId = new Map<string, ActiveTrain>();
  const trainsReferencingTripId = new Map<string, ActiveTrain[]>();
  const trainsByFormattedNo = new Map<string, ActiveTrain[]>();
  const formattedNoByTrain = new Map<ActiveTrain, string>();
  const stationMetaByTrain = new Map<ActiveTrain, { ids: Set<string>; names: Set<string> }>();

  const registerTripRef = (targetTripId: string, train: ActiveTrain) => {
    let list = trainsReferencingTripId.get(targetTripId);
    if (!list) {
      list = [];
      trainsReferencingTripId.set(targetTripId, list);
    }
    list.push(train);
  };

  const getStationMeta = (train: ActiveTrain) => {
    let meta = stationMetaByTrain.get(train);
    if (!meta) {
      const ids = new Set<string>();
      const names = new Set<string>();
      for (const s of train.stops) {
        ids.add(s.stationId);
        const name = STATION_MAP.get(s.stationId)?.name;
        if (name) names.add(name);
      }
      meta = { ids, names };
      stationMetaByTrain.set(train, meta);
    }
    return meta;
  };

  for (const train of coupledFilteredTrains) {
    trainByTripId.set(train.tripId, train);
    if (train.throughTripId) registerTripRef(train.throughTripId, train);
    if (train.prevTripId) registerTripRef(train.prevTripId, train);

    const formattedNo = formatTrainNumber(train.trainNumber, train.trainId, train.tripId);
    if (formattedNo) {
      formattedNoByTrain.set(train, formattedNo);
      let list = trainsByFormattedNo.get(formattedNo);
      if (!list) {
        list = [];
        trainsByFormattedNo.set(formattedNo, list);
      }
      list.push(train);
    }
  }

  const candidateTrains: ActiveTrain[] = [];
  for (const train of coupledFilteredTrains) {
    const formattedNo = formattedNoByTrain.get(train);
    if (!formattedNo) {
      candidateTrains.push(train);
      continue;
    }

    // 2-a. 境界駅において直通ペア（throughTripId / prevTripId 照合）が同一駅に停車中の場合、
    // 終着駅に到着した先行トリップよりも、これから出発する後続トリップを優先して描画する
    const directPairSet = new Set<ActiveTrain>();
    if (train.throughTripId) {
      const t = trainByTripId.get(train.throughTripId);
      if (t && t !== train) directPairSet.add(t);
    }
    if (train.prevTripId) {
      const t = trainByTripId.get(train.prevTripId);
      if (t && t !== train) directPairSet.add(t);
    }
    const referencing = trainsReferencingTripId.get(train.tripId);
    if (referencing) {
      for (const t of referencing) {
        if (t !== train) directPairSet.add(t);
      }
    }

    let hasBetterThroughTrain = false;
    for (const other of directPairSet) {
      if (isSamePhysicalStation(train.currentStationId, other.currentStationId)) {
        const isTrainEnding = train.stops[train.stops.length - 1].stationId === train.currentStationId;
        const isOtherStarting = other.stops[0].stationId === other.currentStationId;
        if (isTrainEnding && isOtherStarting) {
          hasBetterThroughTrain = true;
          break;
        }
      }
    }

    if (hasBetterThroughTrain) {
      continue;
    }

    // 2-b. 同一列車番号のグループ内のみで重複比較（直通ペア同士は絶対に除外しない）
    const sameNoTrains = trainsByFormattedNo.get(formattedNo) || [];
    if (sameNoTrains.length > 1) {
      const trainMeta = getStationMeta(train);
      const destA =
        train.customDestination || STATION_MAP.get(train.destinationStationId)?.name || train.destinationStationId;

      for (const other of sameNoTrains) {
        if (other === train) continue;
        if (directPairSet.has(other)) continue;

        // 行先が異なる場合（分割併結列車等）や、内部列車IDが異なる独立編成の場合は重複とみなさない
        const destB =
          other.customDestination || STATION_MAP.get(other.destinationStationId)?.name || other.destinationStationId;
        if (destA !== destB) continue;
        const sameLine = train.lineId === other.lineId;
        if (sameLine && train.trainId && other.trainId && train.trainId !== other.trainId) continue;
        if (!sameLine && (!train.trainNumber || !other.trainNumber)) continue;

        // 異なる路線間で、共有駅（駅IDまたは物理駅名一致）が境界駅1駅のみの場合は直通接続であり同一区間重複ではない
        let sharedStationCount = 0;
        for (const s of other.stops) {
          if (trainMeta.ids.has(s.stationId)) {
            sharedStationCount++;
          } else {
            const otherName = STATION_MAP.get(s.stationId)?.name;
            if (otherName && trainMeta.names.has(otherName)) {
              sharedStationCount++;
            }
          }
        }
        if (train.lineId !== other.lineId && sharedStationCount <= 1) {
          continue;
        }
        if (sharedStationCount === 0) continue;

        if (other.stops.length > train.stops.length) {
          hasBetterThroughTrain = true;
          break;
        }
        if (other.stops.length === train.stops.length && other.tripId < train.tripId) {
          hasBetterThroughTrain = true;
          break;
        }
      }
    }

    if (!hasBetterThroughTrain) {
      candidateTrains.push(train);
    }
  }

  // 3. 同一運行（路線・進行方向・同一列車ID・行先）および同一区間重複スジの排除
  const uniqueTrains: ActiveTrain[] = [];
  const seenTrainKeys = new Set<string>();
  const seenExactSegmentKeys = new Set<string>();

  for (const train of candidateTrains) {
    // 試運転・臨時列車は個別のtripIdを優先して複数本同時運行を許容
    const primaryId = train.isTestTrain
      ? train.tripId
      : train.trainId || train.trainNumber || formatTrainNumber(train.trainNumber, train.trainId, train.tripId);
    const dest = train.customDestination || train.destinationStationId;
    const key = `${train.lineId}_${train.direction}_${primaryId}_${dest}`;

    if (seenTrainKeys.has(key)) {
      continue;
    }

    // 異なるtrainIdで元データ等に同一スジが多重登録されている場合の物理区間重複防御
    // （併結運転・別種別・別愛称・試運転は除外対象外として保護）
    let exactSegKey: string | null = null;
    if (!train.isTestTrain && !train.coupling && !train.isCoupledActive && train.trainNumber) {
      const formattedNo = formatTrainNumber(train.trainNumber, train.trainId, train.tripId);
      const firstStop = train.stops[0];
      const lastStop = train.stops[train.stops.length - 1];
      exactSegKey = [
        train.lineId,
        train.direction,
        formattedNo,
        train.trainType,
        train.trainName || '',
        firstStop?.stationId || '',
        firstStop?.departureTime || firstStop?.arrivalTime || '',
        lastStop?.stationId || '',
        lastStop?.arrivalTime || lastStop?.departureTime || '',
      ].join('_');
      if (seenExactSegmentKeys.has(exactSegKey)) {
        continue;
      }
    }

    seenTrainKeys.add(key);
    if (exactSegKey) {
      seenExactSegmentKeys.add(exactSegKey);
    }
    uniqueTrains.push(train);
  }

  return uniqueTrains;
}

// 指定駅を通過中または直近に停車する列車を検索
export function getTrainsNearStation(activeTrains: ActiveTrain[], stationId: string): ActiveTrain[] {
  return activeTrains.filter(
    (t) => t.currentStationId === stationId || t.nextStationId === stationId
  );
}
