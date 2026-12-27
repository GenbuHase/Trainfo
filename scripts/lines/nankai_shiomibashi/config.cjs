// 南海汐見橋線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nankai_shiomibashi",
  "name": "南海汐見橋線",
  "stationsFilePath": "src/data/lines/nankai_shiomibashi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nankai_shiomibashi/stationTimetables.json",
    "globalTimetable": "src/data/lines/nankai_shiomibashi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKSH-01",
      "name": "汐見橋",
      "yahooStationId": "25963",
      "inGroupId": null,
      "outGroupId": "4021"
    },
    {
      "id": "NKSH-02",
      "name": "芦原町",
      "yahooStationId": "25803",
      "inGroupId": "4020",
      "outGroupId": "4021"
    },
    {
      "id": "NKSH-03",
      "name": "木津川",
      "yahooStationId": "25919",
      "inGroupId": "4020",
      "outGroupId": "4021"
    },
    {
      "id": "NKSH-04",
      "name": "津守",
      "yahooStationId": "26049",
      "inGroupId": "4020",
      "outGroupId": "4021"
    },
    {
      "id": "NKSH-05",
      "name": "西天下茶屋",
      "yahooStationId": "26107",
      "inGroupId": "4020",
      "outGroupId": "4021"
    },
    {
      "id": "NKSH-06",
      "name": "岸里玉出",
      "yahooStationId": "25905",
      "inGroupId": "4020",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "ラピート": "limited_exp",
    "サザン": "limited_exp",
    "こうや": "limited_exp",
    "りんかん": "limited_exp",
    "泉北ライナー": "limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "空港急行": "airport_exp",
    "急行": "express",
    "区間急行": "section_exp",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 124,
    "2": 109,
    "3": 129,
    "4": 154,
    "5": 159
  }
};
