// 神戸市営地下鉄西神・山手線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kobe_seishin_yamate",
  "name": "神戸市営地下鉄西神・山手線",
  "stationsFilePath": "src/data/lines/kobe_seishin_yamate/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kobe_seishin_yamate/stationTimetables.json",
    "globalTimetable": "src/data/lines/kobe_seishin_yamate/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBS-01",
      "name": "新神戸",
      "yahooStationId": "26400",
      "inGroupId": null,
      "outGroupId": "5861"
    },
    {
      "id": "KBS-02",
      "name": "三宮",
      "yahooStationId": "26376",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-03",
      "name": "県庁前",
      "yahooStationId": "26348",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-04",
      "name": "大倉山",
      "yahooStationId": "26302",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-05",
      "name": "湊川公園",
      "yahooStationId": "26564",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-06",
      "name": "上沢",
      "yahooStationId": "26321",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-07",
      "name": "長田",
      "yahooStationId": "26468",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-08",
      "name": "新長田",
      "yahooStationId": "26405",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-09",
      "name": "板宿",
      "yahooStationId": "26276",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-10",
      "name": "妙法寺",
      "yahooStationId": "26554",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-11",
      "name": "名谷",
      "yahooStationId": "26553",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-12",
      "name": "総合運動公園",
      "yahooStationId": "26419",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-13",
      "name": "学園都市",
      "yahooStationId": "26328",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-14",
      "name": "伊川谷",
      "yahooStationId": "26267",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-15",
      "name": "西神南",
      "yahooStationId": "26417",
      "inGroupId": "5860",
      "outGroupId": "5861"
    },
    {
      "id": "KBS-16",
      "name": "西神中央",
      "yahooStationId": "26416",
      "inGroupId": "5860",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 124,
    "2": 92,
    "3": 114,
    "4": 104,
    "5": 98,
    "6": 96,
    "7": 123,
    "8": 112,
    "9": 246,
    "10": 144,
    "11": 164,
    "12": 159,
    "13": 156,
    "14": 158,
    "15": 224
  }
};
