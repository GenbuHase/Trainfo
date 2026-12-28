// 大井川鐵道大井川本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "oigawa_main",
  "name": "大井川鐵道大井川本線",
  "stationsFilePath": "src/data/lines/oigawa_main/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/oigawa_main/stationTimetables.json",
    "globalTimetable": "src/data/lines/oigawa_main/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OIG-01",
      "name": "金谷",
      "yahooStationId": "23505",
      "inGroupId": null,
      "outGroupId": "5291"
    },
    {
      "id": "OIG-02",
      "name": "新金谷",
      "yahooStationId": "23553",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-03",
      "name": "代官町",
      "yahooStationId": "23576",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-04",
      "name": "日切",
      "yahooStationId": "23613",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-05",
      "name": "合格",
      "yahooStationId": "23533",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-06",
      "name": "門出",
      "yahooStationId": "29866",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-07",
      "name": "神尾",
      "yahooStationId": "23507",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-08",
      "name": "福用",
      "yahooStationId": "23617",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-09",
      "name": "大和田",
      "yahooStationId": "23492",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-10",
      "name": "家山",
      "yahooStationId": "23456",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-11",
      "name": "抜里",
      "yahooStationId": "23598",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-12",
      "name": "川根温泉笹間渡",
      "yahooStationId": "23540",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-13",
      "name": "地名",
      "yahooStationId": "23580",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-14",
      "name": "塩郷",
      "yahooStationId": "23543",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-15",
      "name": "下泉",
      "yahooStationId": "23549",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-16",
      "name": "田野口",
      "yahooStationId": "23574",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-17",
      "name": "駿河徳山",
      "yahooStationId": "23566",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-18",
      "name": "青部",
      "yahooStationId": "23448",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-19",
      "name": "崎平",
      "yahooStationId": "23535",
      "inGroupId": "5290",
      "outGroupId": "5291"
    },
    {
      "id": "OIG-20",
      "name": "千頭",
      "yahooStationId": "23570",
      "inGroupId": "5290",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "express",
    "SL": "express",
    "EL": "express",
    "代行バス": "substitution_bus",
    "区間急行": "section_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 142,
    "2": 168,
    "3": 77,
    "4": 86,
    "5": 81,
    "6": 402,
    "7": 246,
    "8": 236,
    "9": 234,
    "10": 186,
    "11": 122,
    "12": 275,
    "13": 153,
    "14": 279,
    "15": 338,
    "16": 299,
    "17": 191,
    "18": 126,
    "19": 219
  }
};
