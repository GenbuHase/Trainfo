// 近鉄志摩線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_shima",
  "name": "近鉄志摩線",
  "stationsFilePath": "src/data/lines/kintetsu_shima/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_shima/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_shima/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KMS-01",
      "name": "鳥羽",
      "yahooStationId": "25400",
      "inGroupId": null,
      "outGroupId": "3771"
    },
    {
      "id": "KMS-02",
      "name": "中之郷",
      "yahooStationId": "25409",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-03",
      "name": "志摩赤崎",
      "yahooStationId": "25362",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-04",
      "name": "船津",
      "yahooStationId": "25439",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-05",
      "name": "加茂",
      "yahooStationId": "25326",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-06",
      "name": "松尾",
      "yahooStationId": "25443",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-07",
      "name": "白木",
      "yahooStationId": "25370",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-08",
      "name": "五知",
      "yahooStationId": "25353",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-09",
      "name": "沓掛",
      "yahooStationId": "25346",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-10",
      "name": "上之郷",
      "yahooStationId": "25323",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-11",
      "name": "志摩磯部",
      "yahooStationId": "25363",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-12",
      "name": "穴川",
      "yahooStationId": "25256",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-13",
      "name": "志摩横山",
      "yahooStationId": "25366",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-14",
      "name": "鵜方",
      "yahooStationId": "25295",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-15",
      "name": "志摩神明",
      "yahooStationId": "25365",
      "inGroupId": "3770",
      "outGroupId": "3771"
    },
    {
      "id": "KMS-16",
      "name": "賢島",
      "yahooStationId": "25318",
      "inGroupId": "3770",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "しまかぜ": "limited_exp",
    "ひのとり": "limited_exp",
    "アーバンライナー": "limited_exp",
    "青の交響曲": "limited_exp",
    "あをによし": "limited_exp",
    "伊勢志摩ライナー": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "区間急行": "section_exp",
    "準急": "semi_exp",
    "区間準急": "section_semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 85,
    "2": 105,
    "3": 131,
    "4": 132,
    "5": 125,
    "6": 94,
    "7": 248,
    "8": 129,
    "9": 144,
    "10": 112,
    "11": 137,
    "12": 224,
    "13": 89,
    "14": 135,
    "15": 117
  }
};
