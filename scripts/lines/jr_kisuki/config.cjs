// JR木次線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_kisuki",
  "name": "JR木次線",
  "stationsFilePath": "src/data/lines/jr_kisuki/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_kisuki/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_kisuki/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRE-01",
      "name": "宍道",
      "yahooStationId": "26981",
      "inGroupId": null,
      "outGroupId": "2061"
    },
    {
      "id": "JRE-02",
      "name": "南宍道",
      "yahooStationId": "27025",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-03",
      "name": "加茂中",
      "yahooStationId": "26959",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-04",
      "name": "幡屋",
      "yahooStationId": "27008",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-05",
      "name": "出雲大東",
      "yahooStationId": "26928",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-06",
      "name": "南大東",
      "yahooStationId": "27026",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-07",
      "name": "木次",
      "yahooStationId": "26963",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-08",
      "name": "日登",
      "yahooStationId": "27015",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-09",
      "name": "下久野",
      "yahooStationId": "26979",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-10",
      "name": "出雲八代",
      "yahooStationId": "26930",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-11",
      "name": "出雲三成",
      "yahooStationId": "26929",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-12",
      "name": "亀嵩",
      "yahooStationId": "26958",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-13",
      "name": "出雲横田",
      "yahooStationId": "26931",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-14",
      "name": "八川",
      "yahooStationId": "27028",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-15",
      "name": "出雲坂根",
      "yahooStationId": "26924",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-16",
      "name": "三井野原",
      "yahooStationId": "27023",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-17",
      "name": "油木",
      "yahooStationId": "27434",
      "inGroupId": "2060",
      "outGroupId": "2061"
    },
    {
      "id": "JRE-18",
      "name": "備後落合",
      "yahooStationId": "27378",
      "inGroupId": "2060",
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
    "1": 315,
    "2": 402,
    "3": 290,
    "4": 212,
    "5": 339,
    "6": 291,
    "7": 340,
    "8": 563,
    "9": 428,
    "10": 357,
    "11": 413,
    "12": 477,
    "13": 323,
    "14": 584,
    "15": 148,
    "16": 516,
    "17": 546
  }
};
