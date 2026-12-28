// 井原鉄道井原線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ibara_railway",
  "name": "井原鉄道井原線",
  "stationsFilePath": "src/data/lines/ibara_railway/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ibara_railway/stationTimetables.json",
    "globalTimetable": "src/data/lines/ibara_railway/globalTimetable.json"
  },
  "stations": [
    {
      "id": "IBR-01",
      "name": "総社",
      "yahooStationId": "27097",
      "inGroupId": null,
      "outGroupId": "7621"
    },
    {
      "id": "IBR-02",
      "name": "清音",
      "yahooStationId": "27070",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-03",
      "name": "川辺宿",
      "yahooStationId": "29239",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-04",
      "name": "吉備真備",
      "yahooStationId": "29240",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-05",
      "name": "備中呉妹",
      "yahooStationId": "29241",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-06",
      "name": "三谷",
      "yahooStationId": "29242",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-07",
      "name": "矢掛",
      "yahooStationId": "29243",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-08",
      "name": "小田",
      "yahooStationId": "29244",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-09",
      "name": "早雲の里荏原",
      "yahooStationId": "29245",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-10",
      "name": "井原",
      "yahooStationId": "29246",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-11",
      "name": "いずえ",
      "yahooStationId": "29247",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-12",
      "name": "子守唄の里高屋",
      "yahooStationId": "29248",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-13",
      "name": "御領",
      "yahooStationId": "29249",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-14",
      "name": "湯野",
      "yahooStationId": "29250",
      "inGroupId": "7620",
      "outGroupId": "7621"
    },
    {
      "id": "IBR-15",
      "name": "神辺",
      "yahooStationId": "27249",
      "inGroupId": "7620",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 233,
    "2": 156,
    "3": 160,
    "4": 199,
    "5": 268,
    "6": 216,
    "7": 338,
    "8": 230,
    "9": 248,
    "10": 133,
    "11": 133,
    "12": 235,
    "13": 147,
    "14": 143
  }
};
