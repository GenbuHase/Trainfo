// JR山陽本線（上郡～岡山） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_sanyo_kamigori_okayama",
  "name": "JR山陽本線（上郡～岡山）",
  "stationsFilePath": "src/data/lines/jr_sanyo_kamigori_okayama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_sanyo_kamigori_okayama/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_sanyo_kamigori_okayama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRSY1-01",
      "name": "上郡",
      "yahooStationId": "26320",
      "inGroupId": null,
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-02",
      "name": "三石",
      "yahooStationId": "27165",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-03",
      "name": "吉永",
      "yahooStationId": "27183",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-04",
      "name": "和気",
      "yahooStationId": "27184",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-05",
      "name": "熊山",
      "yahooStationId": "27073",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-06",
      "name": "万富",
      "yahooStationId": "27162",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-07",
      "name": "瀬戸",
      "yahooStationId": "27094",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-08",
      "name": "上道",
      "yahooStationId": "27092",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-09",
      "name": "東岡山",
      "yahooStationId": "27137",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-10",
      "name": "高島",
      "yahooStationId": "27098",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-11",
      "name": "西川原",
      "yahooStationId": "29610",
      "inGroupId": "1980",
      "outGroupId": "1981"
    },
    {
      "id": "JRSY1-12",
      "name": "岡山",
      "yahooStationId": "27051",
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
    "1": 598,
    "2": 405,
    "3": 316,
    "4": 271,
    "5": 247,
    "6": 281,
    "7": 277,
    "8": 218,
    "9": 186,
    "10": 136,
    "11": 154
  }
};
