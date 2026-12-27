// JR吉備線（桃太郎線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_kibi",
  "name": "JR吉備線（桃太郎線）",
  "stationsFilePath": "src/data/lines/jr_kibi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_kibi/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_kibi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRU-01",
      "name": "岡山",
      "yahooStationId": "27051",
      "inGroupId": null,
      "outGroupId": "2031"
    },
    {
      "id": "JRU-02",
      "name": "備前三門",
      "yahooStationId": "27156",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-03",
      "name": "大安寺",
      "yahooStationId": "27105",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-04",
      "name": "備前一宮",
      "yahooStationId": "27150",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-05",
      "name": "吉備津",
      "yahooStationId": "27068",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-06",
      "name": "備中高松",
      "yahooStationId": "27147",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-07",
      "name": "足守",
      "yahooStationId": "27035",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-08",
      "name": "服部",
      "yahooStationId": "27132",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-09",
      "name": "東総社",
      "yahooStationId": "27138",
      "inGroupId": "2030",
      "outGroupId": "2031"
    },
    {
      "id": "JRU-10",
      "name": "総社",
      "yahooStationId": "27097",
      "inGroupId": "2030",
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
    "1": 156,
    "2": 127,
    "3": 248,
    "4": 162,
    "5": 229,
    "6": 200,
    "7": 235,
    "8": 239,
    "9": 127
  }
};
