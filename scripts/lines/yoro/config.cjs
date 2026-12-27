// 養老鉄道養老線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "yoro",
  "name": "養老鉄道養老線",
  "stationsFilePath": "src/data/lines/yoro/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/yoro/stationTimetables.json",
    "globalTimetable": "src/data/lines/yoro/globalTimetable.json"
  },
  "stations": [
    {
      "id": "YOR-01",
      "name": "桑名",
      "yahooStationId": "25348",
      "inGroupId": null,
      "outGroupId": "6991"
    },
    {
      "id": "YOR-02",
      "name": "播磨",
      "yahooStationId": "25426",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-03",
      "name": "下深谷",
      "yahooStationId": "25369",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-04",
      "name": "下野代",
      "yahooStationId": "25368",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-05",
      "name": "多度",
      "yahooStationId": "25386",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-06",
      "name": "美濃松山",
      "yahooStationId": "24595",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-07",
      "name": "石津",
      "yahooStationId": "24372",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-08",
      "name": "美濃山崎",
      "yahooStationId": "24597",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-09",
      "name": "駒野",
      "yahooStationId": "24446",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-10",
      "name": "美濃津屋",
      "yahooStationId": "24593",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-11",
      "name": "養老",
      "yahooStationId": "24609",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-12",
      "name": "美濃高田",
      "yahooStationId": "24592",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-13",
      "name": "烏江",
      "yahooStationId": "24415",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-14",
      "name": "大外羽",
      "yahooStationId": "24391",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-15",
      "name": "友江",
      "yahooStationId": "24511",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-16",
      "name": "美濃青柳",
      "yahooStationId": "24596",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-17",
      "name": "西大垣",
      "yahooStationId": "24524",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-18",
      "name": "大垣",
      "yahooStationId": "24388",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-19",
      "name": "室",
      "yahooStationId": "24598",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-20",
      "name": "北大垣",
      "yahooStationId": "24419",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-21",
      "name": "東赤坂",
      "yahooStationId": "24541",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-22",
      "name": "広神戸",
      "yahooStationId": "24558",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-23",
      "name": "北神戸",
      "yahooStationId": "24423",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-24",
      "name": "池野",
      "yahooStationId": "24371",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-25",
      "name": "北池野",
      "yahooStationId": "24417",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-26",
      "name": "美濃本郷",
      "yahooStationId": "24594",
      "inGroupId": "6990",
      "outGroupId": "6991"
    },
    {
      "id": "YOR-27",
      "name": "揖斐",
      "yahooStationId": "24377",
      "inGroupId": "6990",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 143,
    "2": 214,
    "3": 227,
    "4": 188,
    "5": 274,
    "6": 206,
    "7": 191,
    "8": 283,
    "9": 386,
    "10": 348,
    "11": 228,
    "12": 230,
    "13": 122,
    "14": 127,
    "15": 180,
    "16": 171,
    "17": 139,
    "18": 100,
    "19": 105,
    "20": 189,
    "21": 254,
    "22": 128,
    "23": 162,
    "24": 90,
    "25": 91,
    "26": 202
  }
};
