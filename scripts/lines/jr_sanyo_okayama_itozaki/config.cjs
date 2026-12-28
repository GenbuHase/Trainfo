// JR山陽本線（岡山～糸崎） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_sanyo_okayama_itozaki",
  "name": "JR山陽本線（岡山～糸崎）",
  "stationsFilePath": "src/data/lines/jr_sanyo_okayama_itozaki/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_sanyo_okayama_itozaki/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_sanyo_okayama_itozaki/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRSY2-01",
      "name": "岡山",
      "yahooStationId": "27051",
      "inGroupId": null,
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-02",
      "name": "北長瀬",
      "yahooStationId": "29552",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-03",
      "name": "庭瀬",
      "yahooStationId": "27128",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-04",
      "name": "中庄",
      "yahooStationId": "27118",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-05",
      "name": "倉敷",
      "yahooStationId": "27074",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-06",
      "name": "西阿知",
      "yahooStationId": "27122",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-07",
      "name": "新倉敷",
      "yahooStationId": "27090",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-08",
      "name": "金光",
      "yahooStationId": "27081",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-09",
      "name": "鴨方",
      "yahooStationId": "27065",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-10",
      "name": "里庄",
      "yahooStationId": "27087",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-11",
      "name": "笠岡",
      "yahooStationId": "27059",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-12",
      "name": "大門",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRSY2-13",
      "name": "東福山",
      "yahooStationId": "27359",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-14",
      "name": "福山",
      "yahooStationId": "27388",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-15",
      "name": "備後赤坂",
      "yahooStationId": "27377",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-16",
      "name": "松永",
      "yahooStationId": "27407",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-17",
      "name": "東尾道",
      "yahooStationId": "29088",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-18",
      "name": "尾道",
      "yahooStationId": "27227",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY2-19",
      "name": "糸崎",
      "yahooStationId": "27201",
      "inGroupId": "1980",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 221,
    "2": 204,
    "3": 292,
    "4": 297,
    "5": 252,
    "6": 318,
    "7": 369,
    "8": 222,
    "9": 255,
    "10": 272,
    "11": 372,
    "12": 209,
    "13": 256,
    "14": 346,
    "15": 311,
    "16": 193,
    "17": 314,
    "18": 501
  }
};
