// 本州全路線用 高精度OSMトポロジカル軌道ビルダー & 路線モジュール出力エンジン
const fs = require('fs');
const path = require('path');
const { distMeters, subdivideCoordinates } = require('../common/geometryBuilderUtils.cjs');

const LINES_OUT_DIR = path.resolve(__dirname, '../../src/data/lines');

function normName(s) {
  return (s || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/〈[^〉]*〉/g, '')
    .replace(/ヶ/g, 'ケ')
    .replace(/ッ/g, 'ツ')
    .replace(/駅$/g, '')
    .replace(/停留所$/g, '')
    .replace(/\s+/g, '')
    .trim();
}

function angleDeg(p1, p2, p3) {
  const latFactor = Math.cos((p2[0] * Math.PI) / 180);
  const v1 = [p2[0] - p1[0], (p2[1] - p1[1]) * latFactor];
  const v2 = [p3[0] - p2[0], (p3[1] - p2[1]) * latFactor];
  const dot = v1[0] * v2[0] + v1[1] * v2[1];
  const m1 = Math.hypot(v1[0], v1[1]);
  const m2 = Math.hypot(v2[0], v2[1]);
  if (m1 === 0 || m2 === 0) return 0;
  const cos = Math.max(-1, Math.min(1, dot / (m1 * m2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

/**
 * 折り返しスパイク除去 & 端点完全スナップ
 */
function cleanPathCoords(rawCoords, startCoord, endCoord, maxAngle = 128) {
  let pts = rawCoords.slice();
  // 重複近接点削除
  const dedup = [];
  for (const p of pts) {
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
    if (dedup.length === 0 || distMeters(dedup[dedup.length - 1], p) >= 1.0) {
      dedup.push([Number(p[0].toFixed(6)), Number(p[1].toFixed(6))]);
    }
  }
  const sC = [Number(startCoord[0].toFixed(6)), Number(startCoord[1].toFixed(6))];
  const eC = [Number(endCoord[0].toFixed(6)), Number(endCoord[1].toFixed(6))];

  if (dedup.length === 0) {
    pts = [sC, eC];
  } else {
    pts = dedup;
    // 始点・終点の近接重複を取り除く
    while (pts.length > 0 && distMeters(sC, pts[0]) < 8) pts.shift();
    while (pts.length > 0 && distMeters(eC, pts[pts.length - 1]) < 8) pts.pop();
    pts = [sC, ...pts, eC];
  }

  // V字スパイク（急な折り返し）除去（ただし端点自体は絶対保持）
  for (let pass = 0; pass < 8; pass++) {
    let changed = false;
    const next = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const pPrev = next[next.length - 1];
      const pCur = pts[i];
      const pNext = pts[i + 1];
      const deg = angleDeg(pPrev, pCur, pNext);
      const d1 = distMeters(pPrev, pCur);
      const d2 = distMeters(pCur, pNext);
      if (deg > maxAngle && d1 < 400 && d2 < 400) {
        changed = true;
        continue;
      }
      next.push(pCur);
    }
    next.push(pts[pts.length - 1]);
    pts = next;
    if (!changed) break;
  }

  // 280m超の長大エッジを細分化（audit:paths の 300m ジャンプ警告防止）
  const subdivided = subdivideCoordinates(pts, 250);
  // 端点の完全一致を保証
  subdivided[0] = sC;
  subdivided[subdivided.length - 1] = eC;
  return subdivided;
}

/**
 * OSM elements をインデックス化
 */
function indexOsmElements(osmData) {
  const nodeMap = new Map();
  const ways = [];
  const waysMap = new Map();
  const stationNodes = [];
  const relations = [];

  for (const el of osmData.elements || []) {
    if (el.type === 'node') {
      nodeMap.set(el.id, [el.lat, el.lon]);
      if (
        el.tags &&
        el.tags.name &&
        (el.tags.railway === 'station' ||
          el.tags.railway === 'halt' ||
          el.tags.railway === 'tram_stop' ||
          el.tags.public_transport === 'station' ||
          el.tags.public_transport === 'stop_position')
      ) {
        stationNodes.push(el);
      }
    } else if (el.type === 'way') {
      ways.push(el);
      waysMap.set(el.id, el);
    } else if (el.type === 'relation') {
      relations.push(el);
    }
  }
  return { nodeMap, ways, waysMap, stationNodes, relations };
}

/**
 * 距離付き隣接グラフを構築（高速 Dijkstra 用）
 * allowedWayFilter(way) が true の way のみ採用
 */
function buildRailGraph(index, allowedWayFilter = null, snapGapMeters = 0) {
  const adj = new Map();
  const usedWayNodes = new Set();

  function addEdge(u, v, d, wid) {
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    adj.get(u).push({ to: v, dist: d, wid });
    adj.get(v).push({ to: u, dist: d, wid });
  }

  const endpointIds = [];
  for (const w of index.ways) {
    if (!w.nodes || w.nodes.length < 2) continue;
    // 車両基地・側線・引込線は常に除外（allowedWayFilter 指定時も含む）
    if (w.tags?.service === 'yard' || w.tags?.service === 'siding' || w.tags?.service === 'spur') continue;
    if (allowedWayFilter && !allowedWayFilter(w)) continue;
    if (!allowedWayFilter) {
      const rw = w.tags?.railway;
      if (!rw) continue;
      if (!/^(rail|light_rail|subway|tram|monorail|funicular|narrow_gauge|preserved)$/.test(rw)) continue;
    }
    for (let i = 0; i < w.nodes.length - 1; i++) {
      const u = w.nodes[i];
      const v = w.nodes[i + 1];
      const pu = index.nodeMap.get(u);
      const pv = index.nodeMap.get(v);
      if (!pu || !pv) continue;
      const d = distMeters(pu, pv);
      addEdge(u, v, d, w.id);
      usedWayNodes.add(u);
      usedWayNodes.add(v);
    }
    endpointIds.push(w.nodes[0], w.nodes[w.nodes.length - 1]);
  }

  // 微小ギャップのみ接続（駅構内の橋梁・分断対策）
  if (snapGapMeters > 0) {
    const uniq = [...new Set(endpointIds)];
    for (let i = 0; i < uniq.length; i++) {
      const u = uniq[i];
      const pu = index.nodeMap.get(u);
      if (!pu) continue;
      for (let j = i + 1; j < uniq.length; j++) {
        const v = uniq[j];
        const pv = index.nodeMap.get(v);
        if (!pv) continue;
        // 緯度差で粗フィルタ
        if (Math.abs(pu[0] - pv[0]) > 0.001 || Math.abs(pu[1] - pv[1]) > 0.0015) continue;
        const d = distMeters(pu, pv);
        if (d > 0 && d <= snapGapMeters) {
          addEdge(u, v, d * 2.5, -1);
        }
      }
    }
  }

  return { adj, usedWayNodes };
}

/**
 * 座標に最も近いグラフ上のノードを探索（および線分射影点）
 */
function findNearestGraphNode(targetCoord, graph, nodeMap, maxDistM = 600) {
  let bestId = null;
  let bestDist = Infinity;
  for (const nid of graph.usedWayNodes) {
    const p = nodeMap.get(nid);
    if (!p) continue;
    if (Math.abs(p[0] - targetCoord[0]) > 0.015 || Math.abs(p[1] - targetCoord[1]) > 0.02) continue;
    const d = distMeters(targetCoord, p);
    if (d < bestDist) {
      bestDist = d;
      bestId = nid;
    }
  }
  if (bestDist <= maxDistM) return { nodeId: bestId, dist: bestDist, coord: nodeMap.get(bestId) };
  return null;
}

/**
 * 高速バイナリヒープ付き Dijkstra 最短経路探索
 */
function dijkstraShortest(adj, startId, goalId, maxSearchDist = Infinity) {
  if (startId === goalId) return [startId];
  const dist = new Map();
  const prev = new Map();
  dist.set(startId, 0);

  // シンプルな最小ヒープ
  const heap = [[0, startId]];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      const tmp = heap[p];
      heap[p] = heap[i];
      heap[i] = tmp;
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let l = (i << 1) + 1;
        let r = l + 1;
        let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        const tmp = heap[m];
        heap[m] = heap[i];
        heap[i] = tmp;
        i = m;
      }
    }
    return top;
  };

  while (heap.length > 0) {
    const [d, u] = pop();
    if (d > (dist.get(u) ?? Infinity)) continue;
    if (d > maxSearchDist) break;
    if (u === goalId) {
      const pathNodes = [];
      let cur = u;
      while (cur !== undefined) {
        pathNodes.push(cur);
        cur = prev.get(cur);
      }
      return pathNodes.reverse();
    }
    const edges = adj.get(u);
    if (!edges) continue;
    for (const e of edges) {
      const nd = d + e.dist;
      if (nd < (dist.get(e.to) ?? Infinity)) {
        dist.set(e.to, nd);
        prev.set(e.to, u);
        push([nd, e.to]);
      }
    }
  }
  return null;
}

/**
 * 駅名と前の駅座標（またはアンカー）から最適な駅座標を抽出
 * ※ stationDef.lat/lng が指定されていても、OSM駅ノードが近傍(12km以内)に存在すれば実OSM座標を優先採用する
 */
function resolveStationCoord(stationDef, index, prevCoord, lineHints = []) {
  const hintCoord = stationDef.lat != null && stationDef.lng != null ? [stationDef.lat, stationDef.lng] : null;
  if (stationDef.exactCoord && hintCoord) {
    return hintCoord;
  }
  const refCoord = hintCoord || prevCoord;
  const targetNorm = normName(stationDef.name);
  const aliasNorms = new Set([targetNorm, ...(stationDef.osmNames || []).map(normName)]);

  const cands = [];
  for (const sn of index.stationNodes) {
    const nName = normName(sn.tags?.name);
    if (!aliasNorms.has(nName)) continue;
    let score = 0;
    if (sn.tags?.railway === 'station') score += 55;
    if (sn.tags?.railway === 'tram_stop') score += 50;
    if (sn.tags?.railway === 'halt') score += 45;
    if (sn.tags?.public_transport === 'stop_position') score += 25;

    const op = sn.tags?.operator || '';
    const net = sn.tags?.network || '';
    for (const h of lineHints) {
      if (op.includes(h) || net.includes(h) || (sn.tags?.name || '').includes(h)) {
        score += 65;
        break;
      }
    }
    const d = refCoord ? distMeters(refCoord, [sn.lat, sn.lon]) : 0;
    if (refCoord) {
      if (d < 500) score += 80;
      else if (d < 2000) score += 55;
      else if (d < 6000) score += 30;
      else if (d < 15000) score += 10;
      else if (d > 40000) score -= 120;
    }
    cands.push({ lat: sn.lat, lng: sn.lon, score, d });
  }
  if (cands.length > 0) {
    cands.sort((a, b) => b.score - a.score || a.d - b.d);
    if (!hintCoord || cands[0].d <= 12000) {
      return [cands[0].lat, cands[0].lng];
    }
  }
  return hintCoord;
}

/**
 * 路線オブジェクト一式を src/data/lines/<lineId>/ に出力する
 */
function writeLineModuleFiles({ spec, stations, segments, trainTypes }) {
  const outDir = path.join(LINES_OUT_DIR, spec.lineId);
  fs.mkdirSync(outDir, { recursive: true });

  // 1. stations.ts
  const constPrefix = spec.lineId.toUpperCase().replace(/[^A-Z0-9]/g, '_');
  const stationsTs = `import type { Station } from '../../../types';\n\nexport const ${constPrefix}_STATIONS: Station[] = ${JSON.stringify(stations, null, 2)};\n`;
  fs.writeFileSync(path.join(outDir, 'stations.ts'), stationsTs, 'utf8');

  // 2. trackGeometry.json (遅延ロード形式)
  fs.writeFileSync(path.join(outDir, 'trackGeometry.json'), JSON.stringify(segments), 'utf8');
  // 旧 trackGeometry.ts が万一残っていれば削除
  const oldTs = path.join(outDir, 'trackGeometry.ts');
  if (fs.existsSync(oldTs)) fs.unlinkSync(oldTs);

  // 3. trainTypes.ts
  const trainTypesTs = `import type { TrainTypeConfig } from '../../../types';\n\nexport const ${constPrefix}_TRAIN_TYPES: Record<string, TrainTypeConfig> = ${JSON.stringify(trainTypes, null, 2)};\n`;
  fs.writeFileSync(path.join(outDir, 'trainTypes.ts'), trainTypesTs, 'utf8');

  // 4. defaultBounds 自動計算
  let minLat = Infinity, maxLat = -Infinity, minLng = Infinity, maxLng = -Infinity;
  for (const s of stations) {
    if (s.lat < minLat) minLat = s.lat;
    if (s.lat > maxLat) maxLat = s.lat;
    if (s.lng < minLng) minLng = s.lng;
    if (s.lng > maxLng) maxLng = s.lng;
  }
  const padLat = Math.max(0.01, (maxLat - minLat) * 0.08);
  const padLng = Math.max(0.01, (maxLng - minLng) * 0.08);
  const bounds = [
    [Number((minLat - padLat).toFixed(4)), Number((minLng - padLng).toFixed(4))],
    [Number((maxLat + padLat).toFixed(4)), Number((maxLng + padLng).toFixed(4))],
  ];

  // 5. index.ts (時刻表とtrackSegmentsは空で初期化しオンデマンドロード)
  const camelName = spec.lineId.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase()) + 'Line';
  const indexTs = `import type { LineDefinition } from '../../../types';
import { ${constPrefix}_STATIONS } from './stations';
import { ${constPrefix}_TRAIN_TYPES } from './trainTypes';

export const ${camelName}: LineDefinition = {
  id: '${spec.lineId}',
  name: '${spec.name}',
  shortName: '${spec.shortName}',
  operator: '${spec.operator}',
  area: '${spec.area}',
  lineColor: '${spec.lineColor}',
  accentColor: '${spec.accentColor || spec.lineColor}',
  defaultCars: ${spec.defaultCars || 2},
  defaultBounds: ${JSON.stringify(bounds)},
  directionNames: ${JSON.stringify(spec.directionNames, null, 2)},
  stations: ${constPrefix}_STATIONS,
  trackSegments: [],
  trainTypes: ${constPrefix}_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
`;
  fs.writeFileSync(path.join(outDir, 'index.ts'), indexTs, 'utf8');

  return { camelName, outDir, bounds };
}

/**
 * 隣接駅リストから OSM トポロジカル探索で TrackSegment[] と駅座標(誤差0.0mスナップ済)を構築する
 */
function buildLineGeometryFromOsm({ spec, index, graph, fallbackGraph = null, pairEdges = null }) {
  const stationDefs = spec.stations;
  const lineHints = spec.osmHints || [spec.operator, spec.shortName];

  // 第1パス: 全駅座標の解決
  const rawCoords = new Array(stationDefs.length).fill(null);
  let lastGood = null;
  for (let i = 0; i < stationDefs.length; i++) {
    const c = resolveStationCoord(stationDefs[i], index, lastGood, lineHints);
    rawCoords[i] = c;
    if (c) lastGood = c;
  }

  // 第2パス: 欠落駅があれば前後駅の線形補間ではなく警告を出しつつ可能な限りOSMから探索
  const missing = [];
  for (let i = 0; i < stationDefs.length; i++) {
    if (!rawCoords[i]) missing.push(stationDefs[i].name);
  }
  if (missing.length > 0) {
    console.warn(`[GEO WARN] ${spec.lineId}: 未解決駅座標あり -> ${missing.join(', ')}`);
  }

  // 各駅のグラフノード吸着（誤差 0.0m の完全一致座標を確定）
  const snappedNodes = [];
  const snappedCoords = [];
  for (let i = 0; i < stationDefs.length; i++) {
    const target = rawCoords[i];
    if (!target) {
      snappedNodes.push(null);
      snappedCoords.push(null);
      continue;
    }
    const maxSnap = spec.maxSnapMeters || 900;
    let nearest = findNearestGraphNode(target, graph, index.nodeMap, maxSnap);
    if (!nearest && fallbackGraph) {
      nearest = findNearestGraphNode(target, fallbackGraph, index.nodeMap, maxSnap);
    }
    if (nearest) {
      snappedNodes.push(nearest.nodeId);
      snappedCoords.push([Number(nearest.coord[0].toFixed(6)), Number(nearest.coord[1].toFixed(6))]);
    } else {
      snappedNodes.push(null);
      snappedCoords.push([Number(target[0].toFixed(6)), Number(target[1].toFixed(6))]);
    }
  }

  // 駅間ペアを決定（デフォルトは直線順 i -> i+1、環状や分岐は pairEdges で明示可能）
  const edges = [];
  if (pairEdges && pairEdges.length > 0) {
    for (const pe of pairEdges) {
      edges.push(pe);
    }
  } else {
    for (let i = 0; i < stationDefs.length - 1; i++) {
      edges.push({ fromIdx: i, toIdx: i + 1, direction: spec.segmentDirection });
    }
    if (spec.isCircular && stationDefs.length >= 3) {
      edges.push({ fromIdx: stationDefs.length - 1, toIdx: 0, direction: spec.segmentDirection });
    }
  }

  // 第3パス: トポロジカル Dijkstra で全駅間セグメントを生成
  const segments = [];
  let straightFallbackCount = 0;
  for (let eIdx = 0; eIdx < edges.length; eIdx++) {
    const { fromIdx, toIdx, direction, variant } = edges[eIdx];
    const sA = stationDefs[fromIdx];
    const sB = stationDefs[toIdx];
    const cA = snappedCoords[fromIdx];
    const cB = snappedCoords[toIdx];
    if (!cA || !cB) continue;

    const straightD = distMeters(cA, cB);
    const maxSearchD = Math.max(5000, straightD * 3.8);

    let pathNodes = null;
    const nA = snappedNodes[fromIdx];
    const nB = snappedNodes[toIdx];
    if (nA != null && nB != null) {
      pathNodes = dijkstraShortest(graph.adj, nA, nB, maxSearchD);
      if (!pathNodes && fallbackGraph) {
        pathNodes = dijkstraShortest(fallbackGraph.adj, nA, nB, maxSearchD);
      }
      // より長い探索距離でリトライ（山岳迂回・ループ線・大曲線対応）
      if (!pathNodes) {
        pathNodes = dijkstraShortest(graph.adj, nA, nB, Math.max(15000, straightD * 6.5));
      }
      if (!pathNodes && fallbackGraph) {
        pathNodes = dijkstraShortest(fallbackGraph.adj, nA, nB, Math.max(15000, straightD * 6.5));
      }
    }

    let pts;
    if (pathNodes && pathNodes.length >= 2) {
      pts = pathNodes.map((nid) => index.nodeMap.get(nid)).filter(Boolean);
    } else {
      // 別ノードの近接候補（上下線分離等）でも試行
      straightFallbackCount++;
      pts = [cA, cB];
    }

    const cleaned = cleanPathCoords(pts, cA, cB, spec.maxTurnAngle || 128);
    const seg = {
      id: `${spec.lineId}-seg-${eIdx + 1}`,
      fromStationId: sA.id,
      toStationId: sB.id,
      fromName: sA.name,
      toName: sB.name,
      coordinates: cleaned,
    };
    if (direction) seg.direction = direction;
    if (variant) seg.variant = variant;
    segments.push(seg);
  }

  return { snappedCoords, segments, straightFallbackCount, missing };
}

/**
 * デフォルトの trainTypes 辞書を生成
 */
function buildDefaultTrainTypes(spec) {
  if (spec.trainTypes) return spec.trainTypes;
  const lc = spec.lineColor;
  return {
    local: {
      key: 'local',
      name: spec.localTypeName || '普通',
      nameEn: spec.localTypeNameEn || 'Local',
      shortName: spec.localTypeShort || '普通',
      color: lc,
      textColor: spec.localTextColor || '#ffffff',
      bgColor: lc,
      borderColor: lc,
    },
  };
}

module.exports = {
  indexOsmElements,
  buildRailGraph,
  findNearestGraphNode,
  dijkstraShortest,
  cleanPathCoords,
  resolveStationCoord,
  buildLineGeometryFromOsm,
  buildDefaultTrainTypes,
  writeLineModuleFiles,
  normName,
};
