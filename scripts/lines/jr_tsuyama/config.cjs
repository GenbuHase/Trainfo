// JR津山線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_tsuyama",
  "name": "JR津山線",
  "stationsFilePath": "src/data/lines/jr_tsuyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_tsuyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_tsuyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRT-01",
      "name": "岡山",
      "yahooStationId": "27051",
      "inGroupId": null,
      "outGroupId": "1960"
    },
    {
      "id": "JRT-02",
      "name": "法界院",
      "yahooStationId": "27159",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-03",
      "name": "備前原",
      "yahooStationId": "27155",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-04",
      "name": "玉柏",
      "yahooStationId": "27102",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-05",
      "name": "牧山",
      "yahooStationId": "27161",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-06",
      "name": "野々口",
      "yahooStationId": "27131",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-07",
      "name": "金川",
      "yahooStationId": "27062",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-08",
      "name": "建部",
      "yahooStationId": "27100",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-09",
      "name": "福渡",
      "yahooStationId": "27158",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-10",
      "name": "神目",
      "yahooStationId": "27077",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-11",
      "name": "弓削",
      "yahooStationId": "27182",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-12",
      "name": "誕生寺",
      "yahooStationId": "27104",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-13",
      "name": "小原",
      "yahooStationId": "27057",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-14",
      "name": "亀甲",
      "yahooStationId": "27064",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-15",
      "name": "佐良山",
      "yahooStationId": "27088",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-16",
      "name": "津山口",
      "yahooStationId": "27115",
      "inGroupId": "1961",
      "outGroupId": "1960"
    },
    {
      "id": "JRT-17",
      "name": "津山",
      "yahooStationId": "27114",
      "inGroupId": "1961",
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
    "1": 181,
    "2": 223,
    "3": 184,
    "4": 222,
    "5": 328,
    "6": 191,
    "7": 485,
    "8": 252,
    "9": 316,
    "10": 302,
    "11": 232,
    "12": 163,
    "13": 267,
    "14": 291,
    "15": 255,
    "16": 158
  }
};
