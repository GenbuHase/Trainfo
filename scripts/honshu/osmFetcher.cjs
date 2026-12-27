// 複数ミラー対応 Overpass API 取得・キャッシュ共通ヘルパー
const fs = require('fs');
const path = require('path');

const OSM_CACHE_DIR = path.resolve(__dirname, '../cache/osm_honshu');

const ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

let endpointCursor = 0;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getCachePath(cacheKey) {
  fs.mkdirSync(OSM_CACHE_DIR, { recursive: true });
  const safe = cacheKey.replace(/[^a-zA-Z0-9_\-]/g, '_');
  return path.join(OSM_CACHE_DIR, `${safe}.json`);
}

/**
 * Overpass QL を実行して JSON を返す（ローカルキャッシュ優先・複数ミラー自動フェイルオーバー）
 */
async function queryOverpass(cacheKey, ql, options = {}) {
  const { force = false, maxAttempts = 8, timeoutMs = 45000 } = options;
  const cachePath = getCachePath(cacheKey);
  if (!force && fs.existsSync(cachePath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
      if (parsed && Array.isArray(parsed.elements) && parsed.elements.length > 0) {
        return parsed;
      }
    } catch {
      // キャッシュ破損時は再取得
    }
  }

  let lastErr = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const endpoint = ENDPOINTS[(endpointCursor + attempt) % ENDPOINTS.length];
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'User-Agent': 'Trainfo/1.0 (HonshuExpansion)',
        },
        body: 'data=' + encodeURIComponent(ql),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status} from ${endpoint}: ${text.slice(0, 120)}`);
      }
      const data = await res.json();
      if (!data || !Array.isArray(data.elements)) {
        throw new Error(`不正なJSON応答 from ${endpoint}`);
      }
      endpointCursor = (endpointCursor + attempt + 1) % ENDPOINTS.length;
      fs.writeFileSync(cachePath, JSON.stringify(data), 'utf8');
      return data;
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      const waitMs = Math.min(15000, 1500 * (attempt + 1));
      console.warn(`[OSM] ${cacheKey} attempt ${attempt + 1}/${maxAttempts} failed (${endpoint}): ${err.message}`);
      await sleep(waitMs);
    }
  }
  throw new Error(`[OSM] ${cacheKey} 取得失敗: ${lastErr ? lastErr.message : 'unknown'}`);
}

/**
 * バウンディングボックス内の鉄軌道ウェイと駅ノードを一括取得する
 * @param {string} cacheKey
 * @param {[number, number, number, number]} bbox [south, west, north, east]
 * @param {string} railTypes 例: 'rail|light_rail|subway|tram|monorail|funicular|narrow_gauge|miniature|preserved'
 */
async function fetchAreaRailways(cacheKey, bbox, railTypes = 'rail|light_rail|subway|tram|monorail|funicular|narrow_gauge|preserved', options = {}) {
  const [s, w, n, e] = bbox;
  const ql = `
[out:json][timeout:120];
(
  way["railway"~"^(${railTypes})$"](${s},${w},${n},${e});
  node["railway"~"^(station|halt|tram_stop)$"](${s},${w},${n},${e});
  node["public_transport"~"^(station|stop_position)$"]["train"="yes"](${s},${w},${n},${e});
  node["public_transport"="stop_position"]["tram"="yes"](${s},${w},${n},${e});
  node["public_transport"="stop_position"]["light_rail"="yes"](${s},${w},${n},${e});
  node["public_transport"="stop_position"]["monorail"="yes"](${s},${w},${n},${e});
  node["public_transport"="stop_position"]["subway"="yes"](${s},${w},${n},${e});
);
(._;>;);
out body;
`.trim();
  return queryOverpass(cacheKey, ql, options);
}

/**
 * 指定リレーション群または名前パターンで route=train|subway|tram|light_rail|monorail|funicular を取得
 */
async function fetchRouteRelationsByBbox(cacheKey, bbox, options = {}) {
  const [s, w, n, e] = bbox;
  const ql = `
[out:json][timeout:120];
relation["type"="route"]["route"~"^(train|railway|subway|tram|light_rail|monorail|funicular)$"](${s},${w},${n},${e});
(._;>;);
out body;
`.trim();
  return queryOverpass(cacheKey, ql, options);
}

/**
 * 指定駅名や路線名に限定したピンポイント取得（特定路線の補完用）
 */
async function fetchLineByName(cacheKey, nameRegex, bbox, options = {}) {
  const bboxStr = bbox ? `(${bbox[0]},${bbox[1]},${bbox[2]},${bbox[3]})` : '';
  const ql = `
[out:json][timeout:90];
(
  relation["type"="route"]["route"~"^(train|railway|subway|tram|light_rail|monorail|funicular|bus)$"]["name"~"${nameRegex}"]${bboxStr};
  way["railway"~"^(rail|light_rail|subway|tram|monorail|funicular|narrow_gauge|preserved)$"]["name"~"${nameRegex}"]${bboxStr};
);
(._;>;);
out body;
`.trim();
  return queryOverpass(cacheKey, ql, options);
}

/**
 * バウンディングボックス内の道路・バスガイドウェイ等も含む特殊路線取得（ゆとりーとライン等）
 */
async function fetchSpecialWay(cacheKey, ql, options = {}) {
  return queryOverpass(cacheKey, ql, options);
}

module.exports = {
  OSM_CACHE_DIR,
  queryOverpass,
  fetchAreaRailways,
  fetchRouteRelationsByBbox,
  fetchLineByName,
  fetchSpecialWay,
  sleep,
};
