// 近鉄山田線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_yamada",
  "name": "近鉄山田線",
  "stationsFilePath": "src/data/lines/kintetsu_yamada/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_yamada/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_yamada/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KMY-01",
      "name": "伊勢中川",
      "yahooStationId": "25280",
      "inGroupId": null,
      "outGroupId": "3751"
    },
    {
      "id": "KMY-02",
      "name": "伊勢中原",
      "yahooStationId": "25281",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-03",
      "name": "松ヶ崎",
      "yahooStationId": "25444",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-04",
      "name": "松阪",
      "yahooStationId": "25445",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-05",
      "name": "東松阪",
      "yahooStationId": "25430",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-06",
      "name": "櫛田",
      "yahooStationId": "25344",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-07",
      "name": "漕代",
      "yahooStationId": "25350",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-08",
      "name": "斎宮",
      "yahooStationId": "25355",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-09",
      "name": "明星",
      "yahooStationId": "25448",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-10",
      "name": "明野",
      "yahooStationId": "25248",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-11",
      "name": "小俣",
      "yahooStationId": "25315",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-12",
      "name": "宮町",
      "yahooStationId": "25460",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-13",
      "name": "伊勢市",
      "yahooStationId": "25278",
      "inGroupId": "3750",
      "outGroupId": "3751"
    },
    {
      "id": "KMY-14",
      "name": "宇治山田",
      "yahooStationId": "25296",
      "inGroupId": "3750",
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
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 193,
    "2": 187,
    "3": 183,
    "4": 117,
    "5": 246,
    "6": 135,
    "7": 104,
    "8": 174,
    "9": 178,
    "10": 128,
    "11": 145,
    "12": 98,
    "13": 56
  }
};
