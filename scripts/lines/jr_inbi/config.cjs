// JR因美線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_inbi",
  "name": "JR因美線",
  "stationsFilePath": "src/data/lines/jr_inbi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_inbi/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_inbi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRB-01",
      "name": "鳥取",
      "yahooStationId": "26880",
      "inGroupId": null,
      "outGroupId": "1941"
    },
    {
      "id": "JRB-02",
      "name": "津ノ井",
      "yahooStationId": "26879",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-03",
      "name": "東郡家",
      "yahooStationId": "26894",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-04",
      "name": "郡家",
      "yahooStationId": "26865",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-05",
      "name": "河原",
      "yahooStationId": "26859",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-06",
      "name": "国英",
      "yahooStationId": "26861",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-07",
      "name": "鷹狩",
      "yahooStationId": "26874",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-08",
      "name": "用瀬",
      "yahooStationId": "26906",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-09",
      "name": "因幡社",
      "yahooStationId": "26850",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-10",
      "name": "智頭",
      "yahooStationId": "26878",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-11",
      "name": "土師",
      "yahooStationId": "26889",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-12",
      "name": "那岐",
      "yahooStationId": "26885",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-13",
      "name": "美作河井",
      "yahooStationId": "27173",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-14",
      "name": "知和",
      "yahooStationId": "27110",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-15",
      "name": "美作加茂",
      "yahooStationId": "27172",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-16",
      "name": "三浦",
      "yahooStationId": "27163",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-17",
      "name": "美作滝尾",
      "yahooStationId": "27175",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-18",
      "name": "高野",
      "yahooStationId": "27099",
      "inGroupId": "1940",
      "outGroupId": "1941"
    },
    {
      "id": "JRB-19",
      "name": "東津山",
      "yahooStationId": "27139",
      "inGroupId": "1940",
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
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 351,
    "2": 318,
    "3": 175,
    "4": 266,
    "5": 242,
    "6": 207,
    "7": 119,
    "8": 301,
    "9": 484,
    "10": 306,
    "11": 223,
    "12": 763,
    "13": 261,
    "14": 255,
    "15": 291,
    "16": 189,
    "17": 402,
    "18": 335
  }
};
