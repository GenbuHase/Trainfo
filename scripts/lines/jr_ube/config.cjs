// JR宇部線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_ube",
  "name": "JR宇部線",
  "stationsFilePath": "src/data/lines/jr_ube/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_ube/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_ube/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRUB-01",
      "name": "新山口",
      "yahooStationId": "27468",
      "inGroupId": null,
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-02",
      "name": "上嘉川",
      "yahooStationId": "27475",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-03",
      "name": "深溝",
      "yahooStationId": "27558",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-04",
      "name": "周防佐山",
      "yahooStationId": "27510",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-05",
      "name": "岩倉",
      "yahooStationId": "27454",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-06",
      "name": "阿知須",
      "yahooStationId": "27445",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-07",
      "name": "岐波",
      "yahooStationId": "27483",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-08",
      "name": "丸尾",
      "yahooStationId": "27566",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-09",
      "name": "床波",
      "yahooStationId": "27529",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-10",
      "name": "常盤",
      "yahooStationId": "27526",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-11",
      "name": "草江",
      "yahooStationId": "27487",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-12",
      "name": "宇部岬",
      "yahooStationId": "27461",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-13",
      "name": "東新川",
      "yahooStationId": "27555",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-14",
      "name": "琴芝",
      "yahooStationId": "27496",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-15",
      "name": "宇部新川",
      "yahooStationId": "27460",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-16",
      "name": "居能",
      "yahooStationId": "27452",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-17",
      "name": "岩鼻",
      "yahooStationId": "27456",
      "inGroupId": "2140",
      "outGroupId": "2141"
    },
    {
      "id": "JRUB-18",
      "name": "宇部",
      "yahooStationId": "27459",
      "inGroupId": "2140",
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
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 228,
    "2": 254,
    "3": 138,
    "4": 124,
    "5": 133,
    "6": 207,
    "7": 208,
    "8": 287,
    "9": 159,
    "10": 153,
    "11": 109,
    "12": 145,
    "13": 76,
    "14": 106,
    "15": 148,
    "16": 123,
    "17": 230
  }
};
