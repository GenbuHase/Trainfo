// 近鉄生駒線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_ikoma",
  "name": "近鉄生駒線",
  "stationsFilePath": "src/data/lines/kintetsu_ikoma/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_ikoma/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_ikoma/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KGI-01",
      "name": "生駒",
      "yahooStationId": "26598",
      "inGroupId": null,
      "outGroupId": "3800"
    },
    {
      "id": "KGI-02",
      "name": "菜畑",
      "yahooStationId": "26668",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-03",
      "name": "一分",
      "yahooStationId": "26602",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-04",
      "name": "南生駒",
      "yahooStationId": "26696",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-05",
      "name": "萩の台",
      "yahooStationId": "26679",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-06",
      "name": "東山",
      "yahooStationId": "26684",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-07",
      "name": "元山上口",
      "yahooStationId": "26701",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-08",
      "name": "平群",
      "yahooStationId": "26689",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-09",
      "name": "竜田川",
      "yahooStationId": "26657",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-10",
      "name": "勢野北口",
      "yahooStationId": "26650",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-11",
      "name": "信貴山下",
      "yahooStationId": "26643",
      "inGroupId": "3801",
      "outGroupId": "3800"
    },
    {
      "id": "KGI-12",
      "name": "王寺",
      "yahooStationId": "26609",
      "inGroupId": "3801",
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
    "1": 120,
    "2": 113,
    "3": 119,
    "4": 102,
    "5": 101,
    "6": 120,
    "7": 129,
    "8": 132,
    "9": 133,
    "10": 87,
    "11": 84
  }
};
