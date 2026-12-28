// 愛知環状鉄道線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "aichi_loop",
  "name": "愛知環状鉄道線",
  "stationsFilePath": "src/data/lines/aichi_loop/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/aichi_loop/stationTimetables.json",
    "globalTimetable": "src/data/lines/aichi_loop/globalTimetable.json"
  },
  "stations": [
    {
      "id": "AKL-01",
      "name": "岡崎",
      "yahooStationId": "24851",
      "inGroupId": null,
      "outGroupId": "5361"
    },
    {
      "id": "AKL-02",
      "name": "六名",
      "yahooStationId": "25210",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-03",
      "name": "中岡崎",
      "yahooStationId": "25067",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-04",
      "name": "北岡崎",
      "yahooStationId": "24905",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-05",
      "name": "大門",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "AKL-06",
      "name": "北野桝塚",
      "yahooStationId": "24907",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-07",
      "name": "三河上郷",
      "yahooStationId": "25182",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-08",
      "name": "永覚",
      "yahooStationId": "24834",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-09",
      "name": "末野原",
      "yahooStationId": "25001",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-10",
      "name": "三河豊田",
      "yahooStationId": "25191",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-11",
      "name": "新上挙母",
      "yahooStationId": "24979",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-12",
      "name": "新豊田",
      "yahooStationId": "24988",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-13",
      "name": "愛環梅坪",
      "yahooStationId": "29532",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-14",
      "name": "四郷",
      "yahooStationId": "24967",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-15",
      "name": "貝津",
      "yahooStationId": "29533",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-16",
      "name": "保見",
      "yahooStationId": "25158",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-17",
      "name": "篠原",
      "yahooStationId": "24954",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-18",
      "name": "八草",
      "yahooStationId": "29553",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-19",
      "name": "山口",
      "yahooStationId": "25231",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-20",
      "name": "瀬戸口",
      "yahooStationId": "25006",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-21",
      "name": "瀬戸市",
      "yahooStationId": "25007",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-22",
      "name": "中水野",
      "yahooStationId": "25070",
      "inGroupId": "5360",
      "outGroupId": "5361"
    },
    {
      "id": "AKL-23",
      "name": "高蔵寺",
      "yahooStationId": "24923",
      "inGroupId": "5360",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 136,
    "2": 126,
    "3": 143,
    "4": 96,
    "5": 156,
    "6": 142,
    "7": 130,
    "8": 124,
    "9": 137,
    "10": 133,
    "11": 138,
    "12": 153,
    "13": 142,
    "14": 135,
    "15": 107,
    "16": 172,
    "17": 192,
    "18": 177,
    "19": 151,
    "20": 163,
    "21": 195,
    "22": 212
  }
};
