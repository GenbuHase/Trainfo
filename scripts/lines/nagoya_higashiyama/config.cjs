// 名古屋市営地下鉄東山線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nagoya_higashiyama",
  "name": "名古屋市営地下鉄東山線",
  "stationsFilePath": "src/data/lines/nagoya_higashiyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nagoya_higashiyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/nagoya_higashiyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NGH-01",
      "name": "高畑",
      "yahooStationId": "25017",
      "inGroupId": null,
      "outGroupId": "5371"
    },
    {
      "id": "NGH-02",
      "name": "八田",
      "yahooStationId": "25103",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-03",
      "name": "岩塚",
      "yahooStationId": "24820",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-04",
      "name": "中村公園",
      "yahooStationId": "25072",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-05",
      "name": "中村日赤",
      "yahooStationId": "25073",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-06",
      "name": "本陣",
      "yahooStationId": "25162",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-07",
      "name": "亀島",
      "yahooStationId": "24891",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-08",
      "name": "名古屋",
      "yahooStationId": "25077",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-09",
      "name": "伏見",
      "yahooStationId": "25137",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-10",
      "name": "栄",
      "yahooStationId": "24944",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-11",
      "name": "新栄町",
      "yahooStationId": "24985",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-12",
      "name": "千種",
      "yahooStationId": "25033",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-13",
      "name": "今池",
      "yahooStationId": "24816",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-14",
      "name": "池下",
      "yahooStationId": "24805",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-15",
      "name": "覚王山",
      "yahooStationId": "24869",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-16",
      "name": "本山",
      "yahooStationId": "25218",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-17",
      "name": "東山公園",
      "yahooStationId": "25122",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-18",
      "name": "星ヶ丘",
      "yahooStationId": "25156",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-19",
      "name": "一社",
      "yahooStationId": "24804",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-20",
      "name": "上社",
      "yahooStationId": "24888",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-21",
      "name": "本郷",
      "yahooStationId": "25161",
      "inGroupId": "5370",
      "outGroupId": "5371"
    },
    {
      "id": "NGH-22",
      "name": "藤が丘",
      "yahooStationId": "25140",
      "inGroupId": "5370",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 126,
    "2": 122,
    "3": 129,
    "4": 107,
    "5": 87,
    "6": 115,
    "7": 112,
    "8": 142,
    "9": 124,
    "10": 123,
    "11": 108,
    "12": 99,
    "13": 94,
    "14": 85,
    "15": 120,
    "16": 114,
    "17": 136,
    "18": 133,
    "19": 136,
    "20": 84,
    "21": 123
  }
};
