// 叡山電鉄叡山本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "eiden_eizan",
  "name": "叡山電鉄叡山本線",
  "stationsFilePath": "src/data/lines/eiden_eizan/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/eiden_eizan/stationTimetables.json",
    "globalTimetable": "src/data/lines/eiden_eizan/globalTimetable.json"
  },
  "stations": [
    {
      "id": "EDE-01",
      "name": "出町柳",
      "yahooStationId": "25717",
      "inGroupId": null,
      "outGroupId": "5521"
    },
    {
      "id": "EDE-02",
      "name": "元田中",
      "yahooStationId": "25778",
      "inGroupId": "5520",
      "outGroupId": "5521"
    },
    {
      "id": "EDE-03",
      "name": "茶山・京都芸術大学",
      "yahooStationId": "25712",
      "inGroupId": "5520",
      "outGroupId": "5521"
    },
    {
      "id": "EDE-04",
      "name": "一乗寺",
      "yahooStationId": "25595",
      "inGroupId": "5520",
      "outGroupId": "5521"
    },
    {
      "id": "EDE-05",
      "name": "修学院",
      "yahooStationId": "25678",
      "inGroupId": "5520",
      "outGroupId": "5521"
    },
    {
      "id": "EDE-06",
      "name": "宝ケ池",
      "yahooStationId": "25700",
      "inGroupId": "5520",
      "outGroupId": "5521"
    },
    {
      "id": "EDE-07",
      "name": "三宅八幡",
      "yahooStationId": "25772",
      "inGroupId": "5520",
      "outGroupId": "5521"
    },
    {
      "id": "EDE-08",
      "name": "八瀬比叡山口",
      "yahooStationId": "25783",
      "inGroupId": "5520",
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
    "1": 124,
    "2": 86,
    "3": 110,
    "4": 112,
    "5": 133,
    "6": 95,
    "7": 164
  }
};
