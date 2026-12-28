// 富山地方鉄道不二越・上滝線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "toyama_chitetsu_fujikoshi_kamidaki",
  "name": "富山地方鉄道不二越・上滝線",
  "stationsFilePath": "src/data/lines/toyama_chitetsu_fujikoshi_kamidaki/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/toyama_chitetsu_fujikoshi_kamidaki/stationTimetables.json",
    "globalTimetable": "src/data/lines/toyama_chitetsu_fujikoshi_kamidaki/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TCF-01",
      "name": "稲荷町",
      "yahooStationId": "24622",
      "inGroupId": null,
      "outGroupId": "5011"
    },
    {
      "id": "TCF-02",
      "name": "栄町",
      "yahooStationId": "29827",
      "inGroupId": "5010",
      "outGroupId": "5011"
    },
    {
      "id": "TCF-03",
      "name": "不二越",
      "yahooStationId": "24765",
      "inGroupId": "5010",
      "outGroupId": "5011"
    },
    {
      "id": "TCF-04",
      "name": "大泉",
      "yahooStationId": "24645",
      "inGroupId": "5010",
      "outGroupId": "5011"
    },
    {
      "id": "TCF-05",
      "name": "南富山",
      "yahooStationId": "24772",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "TCF-06",
      "name": "朝菜町",
      "yahooStationId": "24614",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-07",
      "name": "上堀",
      "yahooStationId": "24661",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-08",
      "name": "小杉",
      "yahooStationId": "29452",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-09",
      "name": "布市",
      "yahooStationId": "24741",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-10",
      "name": "開発",
      "yahooStationId": "24655",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-11",
      "name": "月岡",
      "yahooStationId": "24710",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-12",
      "name": "大庄",
      "yahooStationId": "24646",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-13",
      "name": "上滝",
      "yahooStationId": "24660",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-14",
      "name": "大川寺",
      "yahooStationId": "24704",
      "inGroupId": "5020",
      "outGroupId": "5021"
    },
    {
      "id": "TCF-15",
      "name": "岩峅寺",
      "yahooStationId": "24624",
      "inGroupId": "5020",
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
    "1": 83,
    "2": 69,
    "3": 134,
    "4": 129,
    "5": 134,
    "6": 108,
    "7": 71,
    "8": 82,
    "9": 138,
    "10": 227,
    "11": 151,
    "12": 228,
    "13": 133,
    "14": 118
  }
};
