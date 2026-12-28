// 静岡鉄道静岡清水線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "shizutetsu",
  "name": "静岡鉄道静岡清水線",
  "stationsFilePath": "src/data/lines/shizutetsu/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/shizutetsu/stationTimetables.json",
    "globalTimetable": "src/data/lines/shizutetsu/globalTimetable.json"
  },
  "stations": [
    {
      "id": "SZT-01",
      "name": "新静岡",
      "yahooStationId": "23555",
      "inGroupId": null,
      "outGroupId": "5281"
    },
    {
      "id": "SZT-02",
      "name": "日吉町",
      "yahooStationId": "23615",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-03",
      "name": "音羽町",
      "yahooStationId": "23497",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-04",
      "name": "春日町",
      "yahooStationId": "23501",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-05",
      "name": "柚木",
      "yahooStationId": "23649",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-06",
      "name": "長沼",
      "yahooStationId": "23590",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-07",
      "name": "古庄",
      "yahooStationId": "23627",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-08",
      "name": "県総合運動場",
      "yahooStationId": "23529",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-09",
      "name": "県立美術館前",
      "yahooStationId": "23530",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-10",
      "name": "草薙",
      "yahooStationId": "23528",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-11",
      "name": "御門台",
      "yahooStationId": "23634",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-12",
      "name": "狐ヶ崎",
      "yahooStationId": "23525",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-13",
      "name": "桜橋",
      "yahooStationId": "23539",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-14",
      "name": "入江岡",
      "yahooStationId": "23473",
      "inGroupId": "5280",
      "outGroupId": "5281"
    },
    {
      "id": "SZT-15",
      "name": "新清水",
      "yahooStationId": "23556",
      "inGroupId": "5280",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "express",
    "通勤急行": "commuter_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 58,
    "2": 68,
    "3": 68,
    "4": 83,
    "5": 117,
    "6": 96,
    "7": 118,
    "8": 103,
    "9": 85,
    "10": 132,
    "11": 96,
    "12": 182,
    "13": 61,
    "14": 87
  }
};
