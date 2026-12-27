// JR山陰本線（仙崎支線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_sanin_senzaki",
  "name": "JR山陰本線（仙崎支線）",
  "stationsFilePath": "src/data/lines/jr_sanin_senzaki/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_sanin_senzaki/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_sanin_senzaki/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRSNZ-01",
      "name": "長門市",
      "yahooStationId": "27533",
      "inGroupId": null,
      "outGroupId": "1911"
    },
    {
      "id": "JRSNZ-02",
      "name": "仙崎",
      "yahooStationId": "27516",
      "inGroupId": "1920",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "サンライズ瀬戸": "limited_exp",
    "サンライズ出雲": "limited_exp",
    "スーパーはくと": "limited_exp",
    "スーパーいなば": "limited_exp",
    "やくも": "limited_exp",
    "スーパーまつかぜ": "limited_exp",
    "スーパーおき": "limited_exp",
    "しおかぜ": "limited_exp",
    "南風": "limited_exp",
    "うずしお": "limited_exp",
    "はまかぜ": "limited_exp",
    "マリンライナー": "rapid",
    "シティライナー": "rapid",
    "アクアライナー": "rapid",
    "ことぶき": "rapid",
    "みよしライナー": "rapid",
    "サンライナー": "rapid",
    "快速": "rapid",
    "通勤ライナー": "rapid",
    "安芸路ライナー": "rapid",
    "とっとりライナー": "rapid",
    "代行バス": "substitution_bus",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 203
  }
};
