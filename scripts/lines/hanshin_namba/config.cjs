// 阪神なんば線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hanshin_namba",
  "name": "阪神なんば線",
  "stationsFilePath": "src/data/lines/hanshin_namba/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hanshin_namba/stationTimetables.json",
    "globalTimetable": "src/data/lines/hanshin_namba/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HSN-01",
      "name": "尼崎",
      "yahooStationId": "26260",
      "inGroupId": null,
      "outGroupId": "4241"
    },
    {
      "id": "HSN-02",
      "name": "大物",
      "yahooStationId": "26448",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-03",
      "name": "出来島",
      "yahooStationId": "26066",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-04",
      "name": "福",
      "yahooStationId": "26164",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-05",
      "name": "伝法",
      "yahooStationId": "26068",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-06",
      "name": "千鳥橋",
      "yahooStationId": "26041",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-07",
      "name": "西九条",
      "yahooStationId": "26104",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-08",
      "name": "九条",
      "yahooStationId": "25924",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-09",
      "name": "ドーム前",
      "yahooStationId": "29653",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-10",
      "name": "桜川",
      "yahooStationId": "25948",
      "inGroupId": "4240",
      "outGroupId": "4241"
    },
    {
      "id": "HSN-11",
      "name": "大阪難波",
      "yahooStationId": "25921",
      "inGroupId": "4240",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "直通特急": "direct_limited_exp",
    "区間特急": "section_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "区間急行": "section_exp",
    "急行": "express",
    "準急": "section_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 74,
    "2": 111,
    "3": 85,
    "4": 109,
    "5": 68,
    "6": 71,
    "7": 95,
    "8": 63,
    "9": 92,
    "10": 66
  }
};
