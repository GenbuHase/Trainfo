// 三岐鉄道三岐線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "sangi_sangi",
  "name": "三岐鉄道三岐線",
  "stationsFilePath": "src/data/lines/sangi_sangi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/sangi_sangi/stationTimetables.json",
    "globalTimetable": "src/data/lines/sangi_sangi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "SNG-01",
      "name": "近鉄富田",
      "yahooStationId": "25340",
      "inGroupId": null,
      "outGroupId": "5451"
    },
    {
      "id": "SNG-02",
      "name": "大矢知",
      "yahooStationId": "25313",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-03",
      "name": "平津",
      "yahooStationId": "25440",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-04",
      "name": "暁学園前",
      "yahooStationId": "25244",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-05",
      "name": "山城",
      "yahooStationId": "25464",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-06",
      "name": "保々",
      "yahooStationId": "25441",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-07",
      "name": "北勢中央公園口",
      "yahooStationId": "25310",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-08",
      "name": "梅戸井",
      "yahooStationId": "25301",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-09",
      "name": "大安",
      "yahooStationId": "25389",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-10",
      "name": "三里",
      "yahooStationId": "25451",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-11",
      "name": "丹生川",
      "yahooStationId": "25415",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-12",
      "name": "伊勢治田",
      "yahooStationId": "25282",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-13",
      "name": "東藤原",
      "yahooStationId": "25429",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-14",
      "name": "西野尻",
      "yahooStationId": "25421",
      "inGroupId": "5450",
      "outGroupId": "5451"
    },
    {
      "id": "SNG-15",
      "name": "西藤原",
      "yahooStationId": "25423",
      "inGroupId": "5450",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 210,
    "2": 141,
    "3": 125,
    "4": 156,
    "5": 214,
    "6": 146,
    "7": 171,
    "8": 198,
    "9": 167,
    "10": 220,
    "11": 122,
    "12": 199,
    "13": 189,
    "14": 116
  }
};
