// 北陸鉄道石川線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hokutetsu_ishikawa",
  "name": "北陸鉄道石川線",
  "stationsFilePath": "src/data/lines/hokutetsu_ishikawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hokutetsu_ishikawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/hokutetsu_ishikawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HTI-01",
      "name": "野町",
      "yahooStationId": "23730",
      "inGroupId": null,
      "outGroupId": "5121"
    },
    {
      "id": "HTI-02",
      "name": "西泉",
      "yahooStationId": "23716",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-03",
      "name": "新西金沢",
      "yahooStationId": "23696",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-04",
      "name": "押野",
      "yahooStationId": "23672",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-05",
      "name": "野々市",
      "yahooStationId": "23728",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-06",
      "name": "野々市工大前",
      "yahooStationId": "23729",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-07",
      "name": "馬替",
      "yahooStationId": "23744",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-08",
      "name": "額住宅前",
      "yahooStationId": "23719",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-09",
      "name": "乙丸",
      "yahooStationId": "23673",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-10",
      "name": "四十万",
      "yahooStationId": "23694",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-11",
      "name": "陽羽里",
      "yahooStationId": "29752",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-12",
      "name": "曽谷",
      "yahooStationId": "23699",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-13",
      "name": "道法寺",
      "yahooStationId": "23710",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-14",
      "name": "井口",
      "yahooStationId": "23660",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-15",
      "name": "小柳",
      "yahooStationId": "23674",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-16",
      "name": "日御子",
      "yahooStationId": "23735",
      "inGroupId": "5120",
      "outGroupId": "5121"
    },
    {
      "id": "HTI-17",
      "name": "鶴来",
      "yahooStationId": "23707",
      "inGroupId": "5120",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "準急": "semi_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 117,
    "2": 115,
    "3": 136,
    "4": 89,
    "5": 67,
    "6": 126,
    "7": 74,
    "8": 96,
    "9": 163,
    "10": 80,
    "11": 64,
    "12": 86,
    "13": 105,
    "14": 86,
    "15": 95,
    "16": 179
  }
};
