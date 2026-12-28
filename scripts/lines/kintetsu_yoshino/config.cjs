// 近鉄吉野線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_yoshino",
  "name": "近鉄吉野線",
  "stationsFilePath": "src/data/lines/kintetsu_yoshino/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_yoshino/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_yoshino/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KFY-01",
      "name": "橿原神宮前",
      "yahooStationId": "26618",
      "inGroupId": null,
      "outGroupId": "3901"
    },
    {
      "id": "KFY-02",
      "name": "岡寺",
      "yahooStationId": "26612",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-03",
      "name": "飛鳥",
      "yahooStationId": "26594",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-04",
      "name": "壺阪山",
      "yahooStationId": "26663",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-05",
      "name": "市尾",
      "yahooStationId": "26600",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-06",
      "name": "葛",
      "yahooStationId": "26631",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-07",
      "name": "吉野口",
      "yahooStationId": "26714",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-08",
      "name": "薬水",
      "yahooStationId": "26630",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-09",
      "name": "福神",
      "yahooStationId": "26687",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-10",
      "name": "大阿太",
      "yahooStationId": "26610",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-11",
      "name": "下市口",
      "yahooStationId": "26645",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-12",
      "name": "越部",
      "yahooStationId": "26634",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-13",
      "name": "六田",
      "yahooStationId": "26699",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-14",
      "name": "大和上市",
      "yahooStationId": "26705",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-15",
      "name": "吉野神宮",
      "yahooStationId": "26715",
      "inGroupId": "3900",
      "outGroupId": "3901"
    },
    {
      "id": "KFY-16",
      "name": "吉野",
      "yahooStationId": "26713",
      "inGroupId": "3900",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 103,
    "2": 104,
    "3": 154,
    "4": 168,
    "5": 167,
    "6": 135,
    "7": 147,
    "8": 138,
    "9": 148,
    "10": 171,
    "11": 135,
    "12": 168,
    "13": 186,
    "14": 71,
    "15": 144
  }
};
