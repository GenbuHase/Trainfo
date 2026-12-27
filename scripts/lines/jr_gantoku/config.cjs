// JR岩徳線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_gantoku",
  "name": "JR岩徳線",
  "stationsFilePath": "src/data/lines/jr_gantoku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_gantoku/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_gantoku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRGT-01",
      "name": "岩国",
      "yahooStationId": "27453",
      "inGroupId": null,
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-02",
      "name": "西岩国",
      "yahooStationId": "27544",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-03",
      "name": "川西",
      "yahooStationId": "27479",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-04",
      "name": "柱野",
      "yahooStationId": "27550",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-05",
      "name": "欽明路",
      "yahooStationId": "27485",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-06",
      "name": "玖珂",
      "yahooStationId": "27486",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-07",
      "name": "周防高森",
      "yahooStationId": "27512",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-08",
      "name": "米川",
      "yahooStationId": "27592",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-09",
      "name": "高水",
      "yahooStationId": "27517",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-10",
      "name": "勝間",
      "yahooStationId": "27474",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-11",
      "name": "大河内",
      "yahooStationId": "27464",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-12",
      "name": "周防久保",
      "yahooStationId": "27509",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-13",
      "name": "生野屋",
      "yahooStationId": "27450",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-14",
      "name": "周防花岡",
      "yahooStationId": "27513",
      "inGroupId": "2120",
      "outGroupId": "2121"
    },
    {
      "id": "JRGT-15",
      "name": "櫛ケ浜",
      "yahooStationId": "27488",
      "inGroupId": "2120",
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
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 259,
    "2": 168,
    "3": 231,
    "4": 547,
    "5": 179,
    "6": 294,
    "7": 303,
    "8": 374,
    "9": 208,
    "10": 200,
    "11": 137,
    "12": 267,
    "13": 166,
    "14": 315
  }
};
