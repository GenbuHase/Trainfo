// JR本四備讃線（瀬戸大橋線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_seto_ohashi",
  "name": "JR本四備讃線（瀬戸大橋線）",
  "stationsFilePath": "src/data/lines/jr_seto_ohashi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_seto_ohashi/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_seto_ohashi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRM-01",
      "name": "茶屋町",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRM-02",
      "name": "植松",
      "yahooStationId": "27044",
      "inGroupId": "7020",
      "outGroupId": "7021"
    },
    {
      "id": "JRM-03",
      "name": "木見",
      "yahooStationId": "27069",
      "inGroupId": "7020",
      "outGroupId": "7021"
    },
    {
      "id": "JRM-04",
      "name": "上の町",
      "yahooStationId": "27063",
      "inGroupId": "7020",
      "outGroupId": "7021"
    },
    {
      "id": "JRM-05",
      "name": "児島",
      "yahooStationId": "27078",
      "inGroupId": "7020",
      "outGroupId": "7021"
    },
    {
      "id": "JRM-06",
      "name": "宇多津",
      "yahooStationId": "27674",
      "inGroupId": "7020",
      "outGroupId": null
    },
    {
      "id": "JRM-07",
      "name": "坂出",
      "yahooStationId": "27704",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRM-08",
      "name": "高松",
      "yahooStationId": "27724",
      "inGroupId": null,
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "サンライズ瀬戸": "limited_exp",
    "サンライズ出雲": "limited_exp",
    "スーパーはくと": "limited_exp",
    "スーパーいなば": "limited_exp",
    "やくも": "limited_exp",
    "スーパーまつかぜ": "limited_exp",
    "スーパーおき": "limited_exp",
    "しおかぜ": "limited_exp",
    "南風": "limited_exp",
    "うずしお": "limited_exp",
    "はまかぜ": "limited_exp",
    "マリンライナー": "rapid",
    "シティライナー": "rapid",
    "アクアライナー": "rapid",
    "ことぶき": "rapid",
    "みよしライナー": "rapid",
    "サンライナー": "rapid",
    "快速": "rapid",
    "通勤ライナー": "rapid",
    "安芸路ライナー": "rapid",
    "とっとりライナー": "rapid",
    "代行バス": "substitution_bus",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 5,
  "baseSectionSeconds": {
    "1": 157,
    "2": 147,
    "3": 218,
    "4": 172,
    "5": 825,
    "6": 208,
    "7": 850
  }
};
