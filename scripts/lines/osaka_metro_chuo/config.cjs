// Osaka Metro中央線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_chuo",
  "name": "Osaka Metro中央線",
  "stationsFilePath": "src/data/lines/osaka_metro_chuo/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_chuo/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_chuo/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMC-01",
      "name": "夢洲",
      "yahooStationId": "29998",
      "inGroupId": null,
      "outGroupId": "4301"
    },
    {
      "id": "OMC-02",
      "name": "コスモスクエア",
      "yahooStationId": "29217",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-03",
      "name": "大阪港",
      "yahooStationId": "25857",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-04",
      "name": "朝潮橋",
      "yahooStationId": "25802",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-05",
      "name": "弁天町",
      "yahooStationId": "26176",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-06",
      "name": "九条",
      "yahooStationId": "25924",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-07",
      "name": "阿波座",
      "yahooStationId": "25815",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-08",
      "name": "本町",
      "yahooStationId": "26182",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-09",
      "name": "堺筋本町",
      "yahooStationId": "25945",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-10",
      "name": "谷町四丁目",
      "yahooStationId": "26032",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-11",
      "name": "森ノ宮",
      "yahooStationId": "26224",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-12",
      "name": "緑橋",
      "yahooStationId": "26201",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-13",
      "name": "深江橋",
      "yahooStationId": "26163",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-14",
      "name": "高井田",
      "yahooStationId": "26015",
      "inGroupId": "4300",
      "outGroupId": "4301"
    },
    {
      "id": "OMC-15",
      "name": "長田",
      "yahooStationId": "26093",
      "inGroupId": "4300",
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
    "1": 221,
    "2": 230,
    "3": 155,
    "4": 151,
    "5": 127,
    "6": 150,
    "7": 109,
    "8": 100,
    "9": 110,
    "10": 141,
    "11": 124,
    "12": 128,
    "13": 138,
    "14": 175
  }
};
