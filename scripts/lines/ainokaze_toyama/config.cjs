// あいの風とやま鉄道線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ainokaze_toyama",
  "name": "あいの風とやま鉄道線",
  "stationsFilePath": "src/data/lines/ainokaze_toyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ainokaze_toyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/ainokaze_toyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "AKT-01",
      "name": "倶利伽羅",
      "yahooStationId": "23686",
      "inGroupId": null,
      "outGroupId": "7881"
    },
    {
      "id": "AKT-02",
      "name": "石動",
      "yahooStationId": "24621",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-03",
      "name": "福岡",
      "yahooStationId": "24761",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-04",
      "name": "西高岡",
      "yahooStationId": "24734",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-05",
      "name": "高岡やぶなみ",
      "yahooStationId": "29785",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-06",
      "name": "高岡",
      "yahooStationId": "24698",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-07",
      "name": "越中大門",
      "yahooStationId": "24635",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-08",
      "name": "小杉",
      "yahooStationId": "24673",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-09",
      "name": "呉羽",
      "yahooStationId": "24665",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-10",
      "name": "富山",
      "yahooStationId": "24721",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-11",
      "name": "新富山口",
      "yahooStationId": "29890",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-12",
      "name": "東富山",
      "yahooStationId": "24754",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-13",
      "name": "水橋",
      "yahooStationId": "24771",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-14",
      "name": "滑川",
      "yahooStationId": "24730",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-15",
      "name": "東滑川",
      "yahooStationId": "24755",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-16",
      "name": "魚津",
      "yahooStationId": "24626",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-17",
      "name": "黒部",
      "yahooStationId": "24667",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-18",
      "name": "生地",
      "yahooStationId": "24620",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-19",
      "name": "西入善",
      "yahooStationId": "24739",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-20",
      "name": "入善",
      "yahooStationId": "24731",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-21",
      "name": "泊",
      "yahooStationId": "24720",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-22",
      "name": "越中宮崎",
      "yahooStationId": "24640",
      "inGroupId": "7880",
      "outGroupId": "7881"
    },
    {
      "id": "AKT-23",
      "name": "市振",
      "yahooStationId": "23899",
      "inGroupId": "7880",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "あいの風ライナー": "rapid",
    "快速": "rapid",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 354,
    "2": 380,
    "3": 198,
    "4": 152,
    "5": 143,
    "6": 207,
    "7": 210,
    "8": 350,
    "9": 259,
    "10": 180,
    "11": 151,
    "12": 244,
    "13": 291,
    "14": 195,
    "15": 269,
    "16": 298,
    "17": 226,
    "18": 223,
    "19": 216,
    "20": 280,
    "21": 251,
    "22": 256
  }
};
