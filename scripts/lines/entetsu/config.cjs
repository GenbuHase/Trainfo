// 遠州鉄道鉄道線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "entetsu",
  "name": "遠州鉄道鉄道線",
  "stationsFilePath": "src/data/lines/entetsu/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/entetsu/stationTimetables.json",
    "globalTimetable": "src/data/lines/entetsu/globalTimetable.json"
  },
  "stations": [
    {
      "id": "ENT-01",
      "name": "新浜松",
      "yahooStationId": "23558",
      "inGroupId": null,
      "outGroupId": "5321"
    },
    {
      "id": "ENT-02",
      "name": "第一通り",
      "yahooStationId": "23575",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-03",
      "name": "遠州病院",
      "yahooStationId": "23486",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-04",
      "name": "八幡",
      "yahooStationId": "23601",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-05",
      "name": "助信",
      "yahooStationId": "23562",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-06",
      "name": "曳馬",
      "yahooStationId": "23485",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-07",
      "name": "上島",
      "yahooStationId": "23479",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-08",
      "name": "自動車学校前",
      "yahooStationId": "23561",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-09",
      "name": "さぎの宮",
      "yahooStationId": "23536",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-10",
      "name": "積志",
      "yahooStationId": "23569",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-11",
      "name": "遠州西ヶ崎",
      "yahooStationId": "23484",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-12",
      "name": "遠州小松",
      "yahooStationId": "23482",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-13",
      "name": "浜北",
      "yahooStationId": "23602",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-14",
      "name": "美薗中央公園",
      "yahooStationId": "23524",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-15",
      "name": "遠州小林",
      "yahooStationId": "23481",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-16",
      "name": "遠州芝本",
      "yahooStationId": "23483",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-17",
      "name": "遠州岩水寺",
      "yahooStationId": "23480",
      "inGroupId": "5320",
      "outGroupId": "5321"
    },
    {
      "id": "ENT-18",
      "name": "西鹿島",
      "yahooStationId": "23593",
      "inGroupId": "5320",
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
    "1": 61,
    "2": 58,
    "3": 94,
    "4": 103,
    "5": 113,
    "6": 115,
    "7": 107,
    "8": 133,
    "9": 139,
    "10": 149,
    "11": 107,
    "12": 113,
    "13": 104,
    "14": 137,
    "15": 181,
    "16": 136,
    "17": 158
  }
};
