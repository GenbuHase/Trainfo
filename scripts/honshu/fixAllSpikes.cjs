// 全路線の trackGeometry.json から急角度スパイク(Uターン折り返しトゲ)を安全に除去するクリーンアップスクリプト
const fs = require('fs');
const path = require('path');

const LINES_DIR = path.resolve(__dirname, '../../src/data/lines');

function distMeters(p1, p2) {
  const dLat = (p2[0] - p1[0]) * 111139;
  const latRad = ((p1[0] + p2[0]) / 2) * (Math.PI / 180);
  const dLng = (p2[1] - p1[1]) * 111139 * Math.cos(latRad);
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

function turnAngle(p1, p2, p3) {
  const cosLat = Math.cos((p2[0] * Math.PI) / 180);
  const v1 = [p2[0] - p1[0], (p2[1] - p1[1]) * cosLat];
  const v2 = [p3[0] - p2[0], (p3[1] - p2[1]) * cosLat];
  const dot = v1[0] * v2[0] + v1[1] * v2[1];
  const m1 = Math.hypot(v1[0], v1[1]);
  const m2 = Math.hypot(v2[0], v2[1]);
  if (m1 === 0 || m2 === 0) return 0;
  return (Math.acos(Math.max(-1, Math.min(1, dot / (m1 * m2)))) * 180) / Math.PI;
}

function fixSegments(targetLineIds = null, angleThreshold = 140) {
  const dirs = targetLineIds || fs.readdirSync(LINES_DIR).filter((d) => fs.statSync(path.join(LINES_DIR, d)).isDirectory()).sort();
  let fixedLines = 0;
  let removedPts = 0;

  for (const id of dirs) {
    const fp = path.join(LINES_DIR, id, 'trackGeometry.json');
    if (!fs.existsSync(fp)) continue;
    const segs = JSON.parse(fs.readFileSync(fp, 'utf8'));
    let lineChanged = false;

    for (const seg of segs) {
      let pts = seg.coordinates;
      if (!Array.isArray(pts) || pts.length < 3) continue;
      for (let pass = 0; pass < 12; pass++) {
        let changed = false;
        const next = [pts[0]];
        for (let i = 1; i < pts.length - 1; i++) {
          const prev = next[next.length - 1];
          const cur = pts[i];
          const nxt = pts[i + 1];
          const deg = turnAngle(prev, cur, nxt);
          const d1 = distMeters(prev, cur);
          const d2 = distMeters(cur, nxt);
          if (deg > angleThreshold && (d1 > 5 || d2 > 5) && d1 < 1200 && d2 < 1200) {
            changed = true;
            removedPts++;
            lineChanged = true;
            continue;
          }
          next.push(cur);
        }
        next.push(pts[pts.length - 1]);
        pts = next;
        if (!changed) break;
      }
      seg.coordinates = pts;
    }

    if (lineChanged) {
      fs.writeFileSync(fp, JSON.stringify(segs), 'utf8');
      fixedLines++;
      console.log(`[FIXED SPIKES] ${id}`);
    }
  }
  console.log(`スパイク修正完了: 修正路線数=${fixedLines}, 除去頂点数=${removedPts} (閾値=${angleThreshold}°)`);
}

if (require.main === module) {
  const rawArgs = process.argv.slice(2);
  let threshold = 140;
  const ids = [];
  for (const a of rawArgs) {
    const m = a.match(/^--threshold=(\d+)$/);
    if (m) threshold = Number(m[1]);
    else ids.push(a);
  }
  fixSegments(ids.length > 0 ? ids : null, threshold);
}

module.exports = { fixSegments };
