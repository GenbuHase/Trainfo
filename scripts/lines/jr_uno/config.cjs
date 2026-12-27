// JR宇野線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_uno",
  "name": "JR宇野線",
  "stationsFilePath": "src/data/lines/jr_uno/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_uno/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_uno/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRL-01",
      "name": "岡山",
      "yahooStationId": "27051",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-02",
      "name": "大元",
      "yahooStationId": "27050",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-03",
      "name": "備前西市",
      "yahooStationId": "27154",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-04",
      "name": "妹尾",
      "yahooStationId": "27095",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-05",
      "name": "備中箕島",
      "yahooStationId": "27149",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-06",
      "name": "早島",
      "yahooStationId": "27136",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-07",
      "name": "久々原",
      "yahooStationId": "27071",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-08",
      "name": "茶屋町",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRL-09",
      "name": "彦崎",
      "yahooStationId": "27141",
      "inGroupId": "2020",
      "outGroupId": "2021"
    },
    {
      "id": "JRL-10",
      "name": "備前片岡",
      "yahooStationId": "27151",
      "inGroupId": "2020",
      "outGroupId": "2021"
    },
    {
      "id": "JRL-11",
      "name": "迫川",
      "yahooStationId": "27133",
      "inGroupId": "2020",
      "outGroupId": "2021"
    },
    {
      "id": "JRL-12",
      "name": "常山",
      "yahooStationId": "27112",
      "inGroupId": "2020",
      "outGroupId": "2021"
    },
    {
      "id": "JRL-13",
      "name": "八浜",
      "yahooStationId": "27134",
      "inGroupId": "2020",
      "outGroupId": "2021"
    },
    {
      "id": "JRL-14",
      "name": "備前田井",
      "yahooStationId": "27153",
      "inGroupId": "2020",
      "outGroupId": "2021"
    },
    {
      "id": "JRL-15",
      "name": "宇野",
      "yahooStationId": "27045",
      "inGroupId": "2020",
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
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 155,
    "2": 140,
    "3": 240,
    "4": 137,
    "5": 118,
    "6": 97,
    "7": 123,
    "8": 193,
    "9": 176,
    "10": 133,
    "11": 101,
    "12": 165,
    "13": 192,
    "14": 171
  }
};
