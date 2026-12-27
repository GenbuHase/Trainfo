// 近鉄奈良線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_nara",
  "name": "近鉄奈良線",
  "stationsFilePath": "src/data/lines/kintetsu_nara/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_nara/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_nara/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KNR-01",
      "name": "布施",
      "yahooStationId": "26171",
      "inGroupId": null,
      "outGroupId": "3791"
    },
    {
      "id": "KNR-02",
      "name": "河内永和",
      "yahooStationId": "25881",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-03",
      "name": "河内小阪",
      "yahooStationId": "25884",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-04",
      "name": "八戸ノ里",
      "yahooStationId": "26225",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-05",
      "name": "若江岩田",
      "yahooStationId": "26241",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-06",
      "name": "河内花園",
      "yahooStationId": "25886",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-07",
      "name": "東花園",
      "yahooStationId": "26146",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-08",
      "name": "瓢箪山",
      "yahooStationId": "26136",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-09",
      "name": "枚岡",
      "yahooStationId": "26154",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-10",
      "name": "額田",
      "yahooStationId": "26110",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-11",
      "name": "石切",
      "yahooStationId": "25820",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-12",
      "name": "生駒",
      "yahooStationId": "26598",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-13",
      "name": "東生駒",
      "yahooStationId": "26683",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-14",
      "name": "富雄",
      "yahooStationId": "26665",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-15",
      "name": "学園前",
      "yahooStationId": "26621",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-16",
      "name": "菖蒲池",
      "yahooStationId": "26596",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-17",
      "name": "大和西大寺",
      "yahooStationId": "26707",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-18",
      "name": "新大宮",
      "yahooStationId": "26648",
      "inGroupId": "3790",
      "outGroupId": "3791"
    },
    {
      "id": "KNR-19",
      "name": "近鉄奈良",
      "yahooStationId": "26628",
      "inGroupId": "3790",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "しまかぜ": "limited_exp",
    "ひのとり": "limited_exp",
    "アーバンライナー": "limited_exp",
    "青の交響曲": "limited_exp",
    "あをによし": "limited_exp",
    "伊勢志摩ライナー": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "区間急行": "section_exp",
    "準急": "semi_exp",
    "区間準急": "section_semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 76,
    "2": 67,
    "3": 69,
    "4": 124,
    "5": 77,
    "6": 70,
    "7": 97,
    "8": 91,
    "9": 64,
    "10": 93,
    "11": 257,
    "12": 88,
    "13": 157,
    "14": 113,
    "15": 80,
    "16": 142,
    "17": 187,
    "18": 116
  }
};
