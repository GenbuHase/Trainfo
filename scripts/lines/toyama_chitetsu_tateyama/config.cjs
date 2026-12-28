// 富山地方鉄道立山線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "toyama_chitetsu_tateyama",
  "name": "富山地方鉄道立山線",
  "stationsFilePath": "src/data/lines/toyama_chitetsu_tateyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/toyama_chitetsu_tateyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/toyama_chitetsu_tateyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TCT-01",
      "name": "寺田",
      "yahooStationId": "24711",
      "inGroupId": null,
      "outGroupId": "5001"
    },
    {
      "id": "TCT-02",
      "name": "稚子塚",
      "yahooStationId": "24707",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-03",
      "name": "田添",
      "yahooStationId": "24701",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-04",
      "name": "五百石",
      "yahooStationId": "24675",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-05",
      "name": "榎町",
      "yahooStationId": "24644",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-06",
      "name": "下段",
      "yahooStationId": "24683",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-07",
      "name": "釜ヶ淵",
      "yahooStationId": "24658",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-08",
      "name": "沢中山",
      "yahooStationId": "24680",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-09",
      "name": "岩峅寺",
      "yahooStationId": "24624",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-10",
      "name": "横江",
      "yahooStationId": "24777",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-11",
      "name": "千垣",
      "yahooStationId": "24706",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-12",
      "name": "有峰口",
      "yahooStationId": "24619",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-13",
      "name": "本宮",
      "yahooStationId": "24768",
      "inGroupId": "5000",
      "outGroupId": "5001"
    },
    {
      "id": "TCT-14",
      "name": "立山",
      "yahooStationId": "24702",
      "inGroupId": "5000",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "limited_exp",
    "特急": "limited_exp",
    "立山": "limited_exp",
    "アルペン": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 151,
    "2": 94,
    "3": 168,
    "4": 106,
    "5": 124,
    "6": 172,
    "7": 131,
    "8": 166,
    "9": 315,
    "10": 340,
    "11": 79,
    "12": 155,
    "13": 428
  }
};
