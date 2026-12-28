// 統合実軌道ジオメトリデータ＆補間計算エンジン
import type { TrackSegment, LineId, Direction } from '../types';
import { getCombinedTrackSegments, getCombinedStations } from './linesRegistry';

// 全登録路線の統合線路セグメント（静的アクセス互換用）
export const STATION_TRACK_SEGMENTS: TrackSegment[] = getCombinedTrackSegments();

// 全線の連続座標リスト（地図描画ポリライン用・互換用）
export const ENTIRE_LINE_COORDINATES: [number, number][] = (() => {
  const coords: [number, number][] = [];
  STATION_TRACK_SEGMENTS.forEach((seg, index) => {
    if (index === 0) {
      coords.push(...seg.coordinates);
    } else {
      coords.push(...seg.coordinates.slice(1));
    }
  });
  return coords;
})();

// 路線ID指定で線路セグメントを取得
export function getTrackSegments(selectedLineIds?: LineId[]): TrackSegment[] {
  return getCombinedTrackSegments(selectedLineIds);
}

// 2点間の距離をメートルで算出 (Haversine Formula)
export function getDistanceMeters(p1: [number, number], p2: [number, number]): number {
  const R = 6371000; // 地球の半径 (m)
  const dLat = ((p2[0] - p1[0]) * Math.PI) / 180;
  const dLon = ((p2[1] - p1[1]) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((p1[0] * Math.PI) / 180) *
      Math.cos((p2[0] * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// 2点間の距離（km）
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  return getDistanceMeters([lat1, lon1], [lat2, lon2]) / 1000;
}

// 2点間の方位角・進行方向角度（度: 0=北, 90=東, 180=南, 270=西）
export function calculateHeading(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const pLat1 = (lat1 * Math.PI) / 180;
  const pLat2 = (lat2 * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const y = Math.sin(dLon) * Math.cos(pLat2);
  const x = Math.cos(pLat1) * Math.sin(pLat2) - Math.sin(pLat1) * Math.cos(pLat2) * Math.cos(dLon);
  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

// 全ロード済み路線の軌道セグメントを (fromStationId, toStationId) で引けるキャッシュインデックス
let _segmentIndexMap: Map<string, TrackSegment[]> | null = null;
const SEGMENT_METRICS_CACHE = new WeakMap<TrackSegment, { distances: number[]; totalDist: number }>();

function ensureSegmentIndexMap(): Map<string, TrackSegment[]> {
  if (!_segmentIndexMap) {
    _segmentIndexMap = new Map();
    const allSegments = getCombinedTrackSegments();
    for (const seg of allSegments) {
      const key = `${seg.fromStationId}\0${seg.toStationId}`;
      let list = _segmentIndexMap.get(key);
      if (!list) {
        list = [];
        _segmentIndexMap.set(key, list);
      }
      list.push(seg);
    }
  }
  return _segmentIndexMap;
}

function getSegmentMetrics(segment: TrackSegment): { distances: number[]; totalDist: number } {
  let cached = SEGMENT_METRICS_CACHE.get(segment);
  if (!cached) {
    const coords = segment.coordinates;
    const distances: number[] = new Array(Math.max(0, coords.length - 1));
    let totalDist = 0;
    for (let i = 0; i < coords.length - 1; i++) {
      const d = getDistanceMeters(coords[i], coords[i + 1]);
      distances[i] = d;
      totalDist += d;
    }
    cached = { distances, totalDist };
    SEGMENT_METRICS_CACHE.set(segment, cached);
  }
  return cached;
}

/**
 * 駅間セグメントを有向グラフ・進行方向・バリアントを考慮して優先度順に探索
 */
function findBestSegment(
  segments: TrackSegment[] | null,
  fromStationId: string,
  toStationId: string,
  dir?: Direction,
  routeVariant?: string
): { segment: TrackSegment | undefined; isReverse: boolean } {
  let forwardCandidates: TrackSegment[];
  let reverseCandidates: TrackSegment[];

  if (segments === null) {
    const indexMap = ensureSegmentIndexMap();
    forwardCandidates = indexMap.get(`${fromStationId}\0${toStationId}`) || [];
    reverseCandidates = indexMap.get(`${toStationId}\0${fromStationId}`) || [];
  } else {
    forwardCandidates = segments.filter(
      (seg) => seg.fromStationId === fromStationId && seg.toStationId === toStationId
    );
    reverseCandidates = segments.filter(
      (seg) => seg.fromStationId === toStationId && seg.toStationId === fromStationId
    );
  }

  // 1. 順方向で variant と direction が完全一致
  if (routeVariant && dir) {
    const s = forwardCandidates.find((seg) => seg.variant === routeVariant && seg.direction === dir);
    if (s) return { segment: s, isReverse: false };
  }

  // 2. 順方向で variant 一致 かつ (direction 未指定 or 'both')
  if (routeVariant) {
    const s = forwardCandidates.find(
      (seg) => seg.variant === routeVariant && (seg.direction === 'both' || !seg.direction)
    );
    if (s) return { segment: s, isReverse: false };
  }

  // 3. 順方向で direction 完全一致
  if (dir) {
    const s = forwardCandidates.find((seg) => seg.direction === dir);
    if (s) return { segment: s, isReverse: false };
  }

  // 4. 順方向で direction 未指定 or 'both'
  const forwardBoth = forwardCandidates.find((seg) => seg.direction === 'both' || !seg.direction);
  if (forwardBoth) return { segment: forwardBoth, isReverse: false };

  // 5. 順方向セグメントが何かしらあれば採用（direction不一致でもフォールバックとして採用）
  if (forwardCandidates.length > 0) {
    return { segment: forwardCandidates[0], isReverse: false };
  }

  // 6. 逆方向で direction 未指定 or 'both'（反転利用）
  const reverseBoth = reverseCandidates.find((seg) => seg.direction === 'both' || !seg.direction);
  if (reverseBoth) return { segment: reverseBoth, isReverse: true };

  // 7. 逆方向で何かしらあれば採用（完全孤立駅間での最後の救済）
  if (reverseCandidates.length > 0) {
    return { segment: reverseCandidates[0], isReverse: true };
  }

  return { segment: undefined, isReverse: false };
}

// 駅間進行比率 ratio (0.0〜1.0) に基づいて、精密な実線路上の座標と方位角を算出
export function interpolateTrackPosition(
  fromStationId: string,
  toStationId: string,
  ratio: number,
  directionOrCustomSegments?: Direction | TrackSegment[],
  routeVariant?: string,
  customSegments?: TrackSegment[]
): { lat: number; lng: number; heading: number; bearing: number } {
  let dir: Direction | undefined;
  let segments: TrackSegment[] | null = null;

  if (Array.isArray(directionOrCustomSegments)) {
    segments = directionOrCustomSegments;
  } else {
    dir = directionOrCustomSegments;
    segments = customSegments ?? null;
  }

  const clampedRatio = Math.max(0, Math.min(1, ratio));

  const { segment, isReverse } = findBestSegment(
    segments,
    fromStationId,
    toStationId,
    dir,
    routeVariant
  );

  if (!segment || segment.coordinates.length < 2) {
    const stations = getCombinedStations();
    const fromSt = stations.find((s) => s.id === fromStationId);
    const toSt = stations.find((s) => s.id === toStationId);
    if (fromSt && toSt) {
      const lat = fromSt.lat + (toSt.lat - fromSt.lat) * clampedRatio;
      const lng = fromSt.lng + (toSt.lng - fromSt.lng) * clampedRatio;
      const heading = calculateHeading(fromSt.lat, fromSt.lng, toSt.lat, toSt.lng);
      return { lat, lng, heading, bearing: heading };
    }
    if (fromSt) {
      return { lat: fromSt.lat, lng: fromSt.lng, heading: 0, bearing: 0 };
    }
    return { lat: 35.73, lng: 139.71, heading: 0, bearing: 0 };
  }

  const rawCoords = segment.coordinates;
  const metrics = getSegmentMetrics(segment);
  const totalDist = metrics.totalDist;

  if (totalDist === 0) {
    const first = isReverse ? rawCoords[rawCoords.length - 1] : rawCoords[0];
    return { lat: first[0], lng: first[1], heading: 0, bearing: 0 };
  }

  const segCount = metrics.distances.length;
  const getPoint = (idx: number) => (isReverse ? rawCoords[segCount - idx] : rawCoords[idx]);
  const getDist = (idx: number) => (isReverse ? metrics.distances[segCount - 1 - idx] : metrics.distances[idx]);

  const targetDist = clampedRatio * totalDist;
  let accumulated = 0;

  for (let i = 0; i < segCount; i++) {
    const segLen = getDist(i);
    const nextAcc = accumulated + segLen;
    if (targetDist <= nextAcc || i === segCount - 1) {
      const segRatio = segLen > 0 ? (targetDist - accumulated) / segLen : 0;
      const p1 = getPoint(i);
      const p2 = getPoint(i + 1);

      const lat = p1[0] + (p2[0] - p1[0]) * segRatio;
      const lng = p1[1] + (p2[1] - p1[1]) * segRatio;

      // 先読み（Lookahead）による進行方向方位角の算出:
      // 現在位置から少し先（約20〜25メートル先）の線路上の点を見据えて方位角を計算することで、
      // 微小セグメント境界でのカクつきを解消し、カーブでも自然かつ滑らかな回転を実現
      const lookaheadMeters = Math.min(25, totalDist * 0.1);
      const aheadTargetDist = Math.min(totalDist, targetDist + Math.max(5, lookaheadMeters));

      let heading = calculateHeading(p1[0], p1[1], p2[0], p2[1]);
      if (aheadTargetDist > targetDist + 0.5) {
        let aheadAcc = accumulated;
        for (let j = i; j < segCount; j++) {
          const aLen = getDist(j);
          const nextAheadAcc = aheadAcc + aLen;
          if (aheadTargetDist <= nextAheadAcc || j === segCount - 1) {
            const aheadSegRatio = aLen > 0 ? (aheadTargetDist - aheadAcc) / aLen : 0;
            const ap1 = getPoint(j);
            const ap2 = getPoint(j + 1);
            const aheadLat = ap1[0] + (ap2[0] - ap1[0]) * aheadSegRatio;
            const aheadLng = ap1[1] + (ap2[1] - ap1[1]) * aheadSegRatio;
            heading = calculateHeading(lat, lng, aheadLat, aheadLng);
            break;
          }
          aheadAcc = nextAheadAcc;
        }
      }

      return { lat, lng, heading, bearing: heading };
    }
    accumulated = nextAcc;
  }

  const last = getPoint(segCount);
  const prevLast = getPoint(segCount - 1) || last;
  const lastHeading = calculateHeading(prevLast[0], prevLast[1], last[0], last[1]);
  return { lat: last[0], lng: last[1], heading: lastHeading, bearing: lastHeading };
}

const TRACK_DISTANCE_CACHE = new Map<string, number>();

/**
 * 軌道距離・セグメントインデックスキャッシュを破棄する（軌道データ遅延ロード完了・解放時に呼び出す）
 */
export function invalidateTrackGeometryCache(): void {
  TRACK_DISTANCE_CACHE.clear();
  _segmentIndexMap = null;
}

/**
 * 2駅間の実線路軌道距離（km）を取得（ポリライン総延長）
 * セグメントが見つからない場合は null を返却
 */
export function getTrackDistanceKm(
  fromStationId: string,
  toStationId: string,
  directionOrCustomSegments?: Direction | TrackSegment[],
  routeVariant?: string,
  customSegments?: TrackSegment[]
): number | null {
  let dir: Direction | undefined;
  let segments: TrackSegment[] | null = null;

  if (Array.isArray(directionOrCustomSegments)) {
    segments = directionOrCustomSegments;
  } else {
    dir = directionOrCustomSegments;
    segments = customSegments ?? null;
  }

  const cacheKey = `${fromStationId}_${toStationId}_${dir || 'any'}_${routeVariant || 'any'}`;
  if (segments === null && TRACK_DISTANCE_CACHE.has(cacheKey)) {
    return TRACK_DISTANCE_CACHE.get(cacheKey)!;
  }

  const { segment } = findBestSegment(
    segments,
    fromStationId,
    toStationId,
    dir,
    routeVariant
  );

  if (!segment || segment.coordinates.length < 2) {
    return null;
  }

  const distKm = getSegmentMetrics(segment).totalDist / 1000;
  if (segments === null) {
    TRACK_DISTANCE_CACHE.set(cacheKey, distKm);
  }
  return distKm;
}
