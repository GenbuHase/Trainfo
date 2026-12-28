// 分岐路線（福井鉄道福武線・豊橋鉄道東田本線・神戸ポートライナー・JR小野田線）の
// YahooTimetableBuilder による不正な isPassing 補間（支線駅↔本線終点間の通過扱い）を除去するクリーンアップスクリプト
const fs = require('fs');
const path = require('path');

const LINES_DIR = path.resolve(__dirname, '../../src/data/lines');

// 各分岐路線の「分岐により直結していない通過禁止ペア集合」を定義
// rule: { branchIds: string[], mainBeyondIds: string[] }
// 1トリップが branchIds の非通過駅を含む場合、mainBeyondIds の isPassing 駅を削除する
// 1トリップが mainBeyondIds の非通過駅を含む場合、branchIds の isPassing 駅を削除する
// さらに branchToJunction（分岐元駅と支線駅の間に挟まる mainBeyondIds の isPassing 駅）も同様に削除する
const BRANCH_RULES = {
  fukui_fukubu: {
    branchIds: ['FKFB-25'], // 福井駅
    mainBeyondIds: ['FKFB-23', 'FKFB-24'], // 仁愛女子高校, 田原町
  },
  toyotetsu_azumada: {
    branchIds: ['TTE-14'], // 運動公園前
    mainBeyondIds: ['TTE-13'], // 赤岩口
  },
  kobe_portliner: {
    branchIds: ['PL-10', 'PL-11', 'PL-12'], // 北埠頭, 中埠頭, 南公園
    mainBeyondIds: ['PL-07', 'PL-08', 'PL-09'], // 医療センター, 計算科学センター, 神戸空港
  },
  jr_onoda: {
    branchIds: ['JRON-10', 'JRON-11'], // 浜河内, 長門本山
    mainBeyondIds: ['JRON-05', 'JRON-06', 'JRON-07', 'JRON-08', 'JRON-09'], // 小野田港〜小野田
  },
};

function cleanLine(lineId) {
  const rule = BRANCH_RULES[lineId];
  if (!rule) return { lineId, skipped: true };
  const gPath = path.join(LINES_DIR, lineId, 'globalTimetable.json');
  if (!fs.existsSync(gPath)) return { lineId, skipped: true };

  const branchSet = new Set(rule.branchIds);
  const mainSet = new Set(rule.mainBeyondIds);
  const trips = JSON.parse(fs.readFileSync(gPath, 'utf8'));
  let cleanedTrips = 0;
  let removedStops = 0;

  for (const t of trips) {
    const hasBranchStop = t.stops.some((s) => !s.isPassing && branchSet.has(s.stationId));
    const hasMainStop = t.stops.some((s) => !s.isPassing && mainSet.has(s.stationId));
    const before = t.stops.length;

    if (hasBranchStop && !hasMainStop) {
      t.stops = t.stops.filter((s) => !(s.isPassing && mainSet.has(s.stationId)));
    } else if (hasMainStop && !hasBranchStop) {
      t.stops = t.stops.filter((s) => !(s.isPassing && branchSet.has(s.stationId)));
    } else if (!hasBranchStop && !hasMainStop) {
      // どちらも停車しない場合、支線駅が誤通過に入っていたら削除
      t.stops = t.stops.filter((s) => !(s.isPassing && branchSet.has(s.stationId)));
    }
    const diff = before - t.stops.length;
    if (diff > 0) {
      cleanedTrips++;
      removedStops += diff;
    }
  }

  if (removedStops > 0) {
    fs.writeFileSync(gPath, JSON.stringify(trips, null, 2), 'utf8');
  }
  return { lineId, totalTrips: trips.length, cleanedTrips, removedStops };
}

function main() {
  const args = process.argv.slice(2);
  const targets = args.length > 0 ? args : Object.keys(BRANCH_RULES);
  for (const id of targets) {
    const res = cleanLine(id);
    if (!res.skipped) {
      console.log(`[BRANCH CLEAN] ${id}: 対象=${res.totalTrips}便, 修正=${res.cleanedTrips}便, 除去誤通過=${res.removedStops}駅`);
    }
  }
}

if (require.main === module) {
  main();
}

module.exports = { cleanLine, BRANCH_RULES };
