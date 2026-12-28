// JR呉線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_kure",
  "name": "JR呉線",
  "stationsFilePath": "src/data/lines/jr_kure/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_kure/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_kure/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRY-01",
      "name": "三原",
      "yahooStationId": "27417",
      "inGroupId": null,
      "outGroupId": "2091"
    },
    {
      "id": "JRY-02",
      "name": "須波",
      "yahooStationId": "27300",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-03",
      "name": "安芸幸崎",
      "yahooStationId": "27189",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-04",
      "name": "忠海",
      "yahooStationId": "27309",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-05",
      "name": "安芸長浜",
      "yahooStationId": "27193",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-06",
      "name": "大乗",
      "yahooStationId": "27221",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-07",
      "name": "竹原",
      "yahooStationId": "27307",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-08",
      "name": "吉名",
      "yahooStationId": "27441",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-09",
      "name": "安芸津",
      "yahooStationId": "27190",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-10",
      "name": "風早",
      "yahooStationId": "27232",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-11",
      "name": "安浦",
      "yahooStationId": "27428",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-12",
      "name": "安登",
      "yahooStationId": "27197",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-13",
      "name": "安芸川尻",
      "yahooStationId": "27188",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-14",
      "name": "仁方",
      "yahooStationId": "27343",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-15",
      "name": "広",
      "yahooStationId": "27364",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-16",
      "name": "新広",
      "yahooStationId": "29380",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-17",
      "name": "安芸阿賀",
      "yahooStationId": "27185",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-18",
      "name": "呉",
      "yahooStationId": "27258",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-19",
      "name": "川原石",
      "yahooStationId": "27248",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-20",
      "name": "吉浦",
      "yahooStationId": "27439",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-21",
      "name": "かるが浜",
      "yahooStationId": "29253",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-22",
      "name": "天応",
      "yahooStationId": "27321",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-23",
      "name": "呉ポートピア",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "JRY-24",
      "name": "小屋浦",
      "yahooStationId": "27272",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-25",
      "name": "水尻",
      "yahooStationId": "29252",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-26",
      "name": "坂",
      "yahooStationId": "27275",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-27",
      "name": "矢野",
      "yahooStationId": "27432",
      "inGroupId": "2090",
      "outGroupId": "2091"
    },
    {
      "id": "JRY-28",
      "name": "海田市",
      "yahooStationId": "27229",
      "inGroupId": "2090",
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
    "1": 244,
    "2": 377,
    "3": 317,
    "4": 201,
    "5": 127,
    "6": 237,
    "7": 323,
    "8": 312,
    "9": 198,
    "10": 361,
    "11": 279,
    "12": 269,
    "13": 257,
    "14": 194,
    "15": 114,
    "16": 114,
    "17": 289,
    "18": 124,
    "19": 135,
    "20": 101,
    "21": 156,
    "22": 107,
    "23": 112,
    "24": 160,
    "25": 176,
    "26": 184,
    "27": 169
  }
};
