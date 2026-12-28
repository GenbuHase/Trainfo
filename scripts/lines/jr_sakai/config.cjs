// JR境線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_sakai",
  "name": "JR境線",
  "stationsFilePath": "src/data/lines/jr_sakai/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_sakai/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_sakai/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRC-01",
      "name": "米子",
      "yahooStationId": "26912",
      "inGroupId": null,
      "outGroupId": "2081"
    },
    {
      "id": "JRC-02",
      "name": "博労町",
      "yahooStationId": "26892",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-03",
      "name": "富士見町",
      "yahooStationId": "26898",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-04",
      "name": "後藤",
      "yahooStationId": "26867",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-05",
      "name": "三本松口",
      "yahooStationId": "26869",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-06",
      "name": "河崎口",
      "yahooStationId": "26858",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-07",
      "name": "弓ケ浜",
      "yahooStationId": "26909",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-08",
      "name": "和田浜",
      "yahooStationId": "26914",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-09",
      "name": "大篠津町",
      "yahooStationId": "26904",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-10",
      "name": "米子空港",
      "yahooStationId": "26855",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-11",
      "name": "中浜",
      "yahooStationId": "26883",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-12",
      "name": "高松町",
      "yahooStationId": "26875",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-13",
      "name": "余子",
      "yahooStationId": "26848",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-14",
      "name": "上道",
      "yahooStationId": "26846",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-15",
      "name": "馬場崎町",
      "yahooStationId": "26893",
      "inGroupId": "2080",
      "outGroupId": "2081"
    },
    {
      "id": "JRC-16",
      "name": "境港",
      "yahooStationId": "26868",
      "inGroupId": "2080",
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
    "1": 103,
    "2": 71,
    "3": 85,
    "4": 117,
    "5": 192,
    "6": 189,
    "7": 244,
    "8": 139,
    "9": 159,
    "10": 77,
    "11": 111,
    "12": 88,
    "13": 134,
    "14": 99,
    "15": 94
  }
};
