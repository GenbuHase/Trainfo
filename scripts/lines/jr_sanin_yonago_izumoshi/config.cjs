// JR山陰本線（米子～出雲市） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_sanin_yonago_izumoshi",
  "name": "JR山陰本線（米子～出雲市）",
  "stationsFilePath": "src/data/lines/jr_sanin_yonago_izumoshi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_sanin_yonago_izumoshi/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_sanin_yonago_izumoshi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRSN3-01",
      "name": "米子",
      "yahooStationId": "26912",
      "inGroupId": null,
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-02",
      "name": "安来",
      "yahooStationId": "27029",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-03",
      "name": "荒島",
      "yahooStationId": "26921",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-04",
      "name": "揖屋",
      "yahooStationId": "26935",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-05",
      "name": "東松江",
      "yahooStationId": "27014",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-06",
      "name": "松江",
      "yahooStationId": "27021",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-07",
      "name": "乃木",
      "yahooStationId": "27006",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-08",
      "name": "玉造温泉",
      "yahooStationId": "26991",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-09",
      "name": "来待",
      "yahooStationId": "26964",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-10",
      "name": "宍道",
      "yahooStationId": "26981",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-11",
      "name": "荘原",
      "yahooStationId": "26976",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-12",
      "name": "直江",
      "yahooStationId": "26999",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN3-13",
      "name": "出雲市",
      "yahooStationId": "26925",
      "inGroupId": "1900",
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
    "1": 433,
    "2": 298,
    "3": 331,
    "4": 183,
    "5": 384,
    "6": 167,
    "7": 239,
    "8": 349,
    "9": 267,
    "10": 255,
    "11": 351,
    "12": 329
  }
};
