// JR可部線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_kabe",
  "name": "JR可部線",
  "stationsFilePath": "src/data/lines/jr_kabe/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_kabe/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_kabe/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRKB-01",
      "name": "横川",
      "yahooStationId": "27437",
      "inGroupId": null,
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-02",
      "name": "三滝",
      "yahooStationId": "27410",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-03",
      "name": "安芸長束",
      "yahooStationId": "27192",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-04",
      "name": "下祇園",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRKB-05",
      "name": "古市橋",
      "yahooStationId": "27399",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-06",
      "name": "大町",
      "yahooStationId": "27223",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-07",
      "name": "緑井",
      "yahooStationId": "27412",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-08",
      "name": "七軒茶屋",
      "yahooStationId": "27282",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-09",
      "name": "梅林",
      "yahooStationId": "27356",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-10",
      "name": "上八木",
      "yahooStationId": "27243",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-11",
      "name": "中島",
      "yahooStationId": "27334",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-12",
      "name": "可部",
      "yahooStationId": "27236",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-13",
      "name": "河戸帆待川",
      "yahooStationId": "29778",
      "inGroupId": "2110",
      "outGroupId": "2111"
    },
    {
      "id": "JRKB-14",
      "name": "あき亀山",
      "yahooStationId": "29779",
      "inGroupId": "2110",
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
    "1": 96,
    "2": 150,
    "3": 1800,
    "4": 1800,
    "5": 125,
    "6": 100,
    "7": 79,
    "8": 162,
    "9": 151,
    "10": 140,
    "11": 137,
    "12": 87,
    "13": 97
  }
};
