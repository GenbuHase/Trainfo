// のと鉄道七尾線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "noto_nanao",
  "name": "のと鉄道七尾線",
  "stationsFilePath": "src/data/lines/noto_nanao/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/noto_nanao/stationTimetables.json",
    "globalTimetable": "src/data/lines/noto_nanao/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NTN-01",
      "name": "七尾",
      "yahooStationId": "23714",
      "inGroupId": null,
      "outGroupId": "5111"
    },
    {
      "id": "NTN-02",
      "name": "和倉温泉",
      "yahooStationId": "23757",
      "inGroupId": "5110",
      "outGroupId": "5111"
    },
    {
      "id": "NTN-03",
      "name": "田鶴浜",
      "yahooStationId": "23702",
      "inGroupId": "5110",
      "outGroupId": "5111"
    },
    {
      "id": "NTN-04",
      "name": "笠師保",
      "yahooStationId": "23679",
      "inGroupId": "5110",
      "outGroupId": "5111"
    },
    {
      "id": "NTN-05",
      "name": "能登中島",
      "yahooStationId": "23723",
      "inGroupId": "5110",
      "outGroupId": "5111"
    },
    {
      "id": "NTN-06",
      "name": "西岸",
      "yahooStationId": "23718",
      "inGroupId": "5110",
      "outGroupId": "5111"
    },
    {
      "id": "NTN-07",
      "name": "能登鹿島",
      "yahooStationId": "23722",
      "inGroupId": "5110",
      "outGroupId": "5111"
    },
    {
      "id": "NTN-08",
      "name": "穴水",
      "yahooStationId": "23655",
      "inGroupId": "5110",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "のと里山里海": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 424,
    "2": 292,
    "3": 284,
    "4": 292,
    "5": 399,
    "6": 359,
    "7": 452
  }
};
