// 名鉄小牧線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_komaki",
  "name": "名鉄小牧線",
  "stationsFilePath": "src/data/lines/meitetsu_komaki/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_komaki/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_komaki/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KM-01",
      "name": "上飯田",
      "yahooStationId": "24881",
      "inGroupId": null,
      "outGroupId": "3561"
    },
    {
      "id": "KM-02",
      "name": "味鋺",
      "yahooStationId": "24793",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-03",
      "name": "味美",
      "yahooStationId": "24794",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-04",
      "name": "春日井",
      "yahooStationId": "24873",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-05",
      "name": "牛山",
      "yahooStationId": "24827",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-06",
      "name": "間内",
      "yahooStationId": "25167",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-07",
      "name": "小牧口",
      "yahooStationId": "24936",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-08",
      "name": "小牧",
      "yahooStationId": "24935",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-09",
      "name": "小牧原",
      "yahooStationId": "24937",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-10",
      "name": "味岡",
      "yahooStationId": "24792",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-11",
      "name": "田県神社前",
      "yahooStationId": "25019",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-12",
      "name": "楽田",
      "yahooStationId": "24898",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-13",
      "name": "羽黒",
      "yahooStationId": "25105",
      "inGroupId": "3560",
      "outGroupId": "3561"
    },
    {
      "id": "KM-14",
      "name": "犬山",
      "yahooStationId": "24812",
      "inGroupId": "3560",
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
    "1": 161,
    "2": 78,
    "3": 164,
    "4": 124,
    "5": 77,
    "6": 97,
    "7": 74,
    "8": 114,
    "9": 93,
    "10": 87,
    "11": 122,
    "12": 165,
    "13": 230
  }
};
