// JR小野田線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_onoda",
  "name": "JR小野田線",
  "stationsFilePath": "src/data/lines/jr_onoda/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_onoda/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_onoda/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRON-01",
      "name": "居能",
      "yahooStationId": "27452",
      "inGroupId": null,
      "outGroupId": "2151"
    },
    {
      "id": "JRON-02",
      "name": "妻崎",
      "yahooStationId": "27525",
      "inGroupId": "2150",
      "outGroupId": "2151"
    },
    {
      "id": "JRON-03",
      "name": "長門長沢",
      "yahooStationId": "27534",
      "inGroupId": "2150",
      "outGroupId": "2151"
    },
    {
      "id": "JRON-04",
      "name": "雀田",
      "yahooStationId": "27515",
      "inGroupId": "2150",
      "outGroupId": "2151"
    },
    {
      "id": "JRON-05",
      "name": "小野田港",
      "yahooStationId": "27471",
      "inGroupId": "2150",
      "outGroupId": "2151"
    },
    {
      "id": "JRON-06",
      "name": "南小野田",
      "yahooStationId": "27571",
      "inGroupId": "2150",
      "outGroupId": "2151"
    },
    {
      "id": "JRON-07",
      "name": "南中川",
      "yahooStationId": "27573",
      "inGroupId": "2150",
      "outGroupId": "2151"
    },
    {
      "id": "JRON-08",
      "name": "目出",
      "yahooStationId": "27577",
      "inGroupId": "2150",
      "outGroupId": "2151"
    },
    {
      "id": "JRON-09",
      "name": "小野田",
      "yahooStationId": "27470",
      "inGroupId": "2150",
      "outGroupId": null
    },
    {
      "id": "JRON-10",
      "name": "浜河内",
      "yahooStationId": "27553",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRON-11",
      "name": "長門本山",
      "yahooStationId": "27538",
      "inGroupId": "2160",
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
    "1": 238,
    "2": 86,
    "3": 129,
    "4": 176,
    "5": 79,
    "6": 124,
    "7": 136,
    "8": 136,
    "9": 604,
    "10": 115
  }
};
