// 名鉄犬山線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_inuyama",
  "name": "名鉄犬山線",
  "stationsFilePath": "src/data/lines/meitetsu_inuyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_inuyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_inuyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "IY-01",
      "name": "東枇杷島",
      "yahooStationId": "25120",
      "inGroupId": null,
      "outGroupId": "3531"
    },
    {
      "id": "IY-02",
      "name": "下小田井",
      "yahooStationId": "24972",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-03",
      "name": "中小田井",
      "yahooStationId": "25068",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-04",
      "name": "上小田井",
      "yahooStationId": "24882",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-05",
      "name": "西春",
      "yahooStationId": "25097",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-06",
      "name": "徳重・名古屋芸大",
      "yahooStationId": "25052",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-07",
      "name": "大山寺",
      "yahooStationId": "25013",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-08",
      "name": "岩倉",
      "yahooStationId": "24819",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-09",
      "name": "石仏",
      "yahooStationId": "24808",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-10",
      "name": "布袋",
      "yahooStationId": "25157",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-11",
      "name": "江南",
      "yahooStationId": "24925",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-12",
      "name": "柏森",
      "yahooStationId": "24871",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-13",
      "name": "扶桑",
      "yahooStationId": "25143",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-14",
      "name": "木津用水",
      "yahooStationId": "24933",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-15",
      "name": "犬山口",
      "yahooStationId": "24813",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-16",
      "name": "犬山",
      "yahooStationId": "24812",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-17",
      "name": "犬山遊園",
      "yahooStationId": "24814",
      "inGroupId": "3530",
      "outGroupId": "3531"
    },
    {
      "id": "IY-18",
      "name": "新鵜沼",
      "yahooStationId": "24465",
      "inGroupId": "3530",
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
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 111,
    "2": 119,
    "3": 86,
    "4": 173,
    "5": 105,
    "6": 78,
    "7": 127,
    "8": 149,
    "9": 173,
    "10": 145,
    "11": 199,
    "12": 158,
    "13": 101,
    "14": 117,
    "15": 78,
    "16": 98,
    "17": 68
  }
};
