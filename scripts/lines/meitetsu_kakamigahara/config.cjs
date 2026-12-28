// 名鉄各務原線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_kakamigahara",
  "name": "名鉄各務原線",
  "stationsFilePath": "src/data/lines/meitetsu_kakamigahara/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_kakamigahara/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_kakamigahara/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KG-01",
      "name": "新鵜沼",
      "yahooStationId": "24465",
      "inGroupId": null,
      "outGroupId": "3520"
    },
    {
      "id": "KG-02",
      "name": "鵜沼宿",
      "yahooStationId": "24383",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-03",
      "name": "羽場",
      "yahooStationId": "24536",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-04",
      "name": "苧ヶ瀬",
      "yahooStationId": "24394",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-05",
      "name": "名電各務原",
      "yahooStationId": "24599",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-06",
      "name": "二十軒",
      "yahooStationId": "24529",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-07",
      "name": "三柿野",
      "yahooStationId": "24577",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-08",
      "name": "六軒",
      "yahooStationId": "24611",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-09",
      "name": "各務原市役所前",
      "yahooStationId": "24398",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-10",
      "name": "市民公園前",
      "yahooStationId": "24456",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-11",
      "name": "新那加",
      "yahooStationId": "24472",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-12",
      "name": "新加納",
      "yahooStationId": "24467",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-13",
      "name": "高田橋",
      "yahooStationId": "24491",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-14",
      "name": "手力",
      "yahooStationId": "24506",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-15",
      "name": "切通",
      "yahooStationId": "24426",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-16",
      "name": "細畑",
      "yahooStationId": "24565",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-17",
      "name": "田神",
      "yahooStationId": "24493",
      "inGroupId": "3521",
      "outGroupId": "3520"
    },
    {
      "id": "KG-18",
      "name": "名鉄岐阜",
      "yahooStationId": "24468",
      "inGroupId": "3521",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "ミュースカイ": "mu_sky",
    "快速特急": "rapid_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 98,
    "2": 84,
    "3": 83,
    "4": 86,
    "5": 95,
    "6": 98,
    "7": 103,
    "8": 108,
    "9": 52,
    "10": 74,
    "11": 76,
    "12": 98,
    "13": 66,
    "14": 74,
    "15": 85,
    "16": 125,
    "17": 92
  }
};
