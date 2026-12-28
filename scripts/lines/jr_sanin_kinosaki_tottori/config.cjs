// JR山陰本線（城崎温泉～鳥取） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_sanin_kinosaki_tottori",
  "name": "JR山陰本線（城崎温泉～鳥取）",
  "stationsFilePath": "src/data/lines/jr_sanin_kinosaki_tottori/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_sanin_kinosaki_tottori/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_sanin_kinosaki_tottori/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRSN1-01",
      "name": "城崎温泉",
      "yahooStationId": "26336",
      "inGroupId": null,
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-02",
      "name": "竹野",
      "yahooStationId": "26435",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-03",
      "name": "佐津",
      "yahooStationId": "26371",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-04",
      "name": "柴山",
      "yahooStationId": "26391",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-05",
      "name": "香住",
      "yahooStationId": "26318",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-06",
      "name": "鎧",
      "yahooStationId": "26589",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-07",
      "name": "餘部",
      "yahooStationId": "26263",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-08",
      "name": "久谷",
      "yahooStationId": "26343",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-09",
      "name": "浜坂",
      "yahooStationId": "26503",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-10",
      "name": "諸寄",
      "yahooStationId": "26575",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-11",
      "name": "居組",
      "yahooStationId": "26269",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-12",
      "name": "東浜",
      "yahooStationId": "26895",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-13",
      "name": "岩美",
      "yahooStationId": "26851",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-14",
      "name": "大岩",
      "yahooStationId": "26854",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-15",
      "name": "福部",
      "yahooStationId": "26897",
      "inGroupId": "1890",
      "outGroupId": "1891"
    },
    {
      "id": "JRSN1-16",
      "name": "鳥取",
      "yahooStationId": "26880",
      "inGroupId": "1890",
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
    "1": 413,
    "2": 445,
    "3": 161,
    "4": 278,
    "5": 330,
    "6": 133,
    "7": 310,
    "8": 410,
    "9": 132,
    "10": 284,
    "11": 214,
    "12": 269,
    "13": 194,
    "14": 225,
    "15": 546
  }
};
