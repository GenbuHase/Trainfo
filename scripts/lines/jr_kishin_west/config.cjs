// JR姫新線（上月～新見） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_kishin_west",
  "name": "JR姫新線（上月～新見）",
  "stationsFilePath": "src/data/lines/jr_kishin_west/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_kishin_west/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_kishin_west/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRKW-01",
      "name": "上月",
      "yahooStationId": "26354",
      "inGroupId": null,
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-02",
      "name": "美作土居",
      "yahooStationId": "27176",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-03",
      "name": "美作江見",
      "yahooStationId": "27168",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-04",
      "name": "楢原",
      "yahooStationId": "27119",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-05",
      "name": "林野",
      "yahooStationId": "27135",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-06",
      "name": "勝間田",
      "yahooStationId": "27060",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-07",
      "name": "西勝間田",
      "yahooStationId": "27125",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-08",
      "name": "美作大崎",
      "yahooStationId": "27170",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-09",
      "name": "東津山",
      "yahooStationId": "27139",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-10",
      "name": "津山",
      "yahooStationId": "27114",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-11",
      "name": "院庄",
      "yahooStationId": "27042",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-12",
      "name": "美作千代",
      "yahooStationId": "27174",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-13",
      "name": "坪井",
      "yahooStationId": "27113",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-14",
      "name": "美作追分",
      "yahooStationId": "27169",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-15",
      "name": "美作落合",
      "yahooStationId": "27171",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-16",
      "name": "古見",
      "yahooStationId": "27080",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-17",
      "name": "久世",
      "yahooStationId": "27072",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-18",
      "name": "中国勝山",
      "yahooStationId": "27108",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-19",
      "name": "月田",
      "yahooStationId": "27111",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-20",
      "name": "富原",
      "yahooStationId": "27117",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-21",
      "name": "刑部",
      "yahooStationId": "27055",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-22",
      "name": "丹治部",
      "yahooStationId": "27101",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-23",
      "name": "岩山",
      "yahooStationId": "27041",
      "inGroupId": "1950",
      "outGroupId": "1951"
    },
    {
      "id": "JRKW-24",
      "name": "新見",
      "yahooStationId": "27121",
      "inGroupId": "1950",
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
    "1": 492,
    "2": 359,
    "3": 254,
    "4": 301,
    "5": 334,
    "6": 252,
    "7": 184,
    "8": 313,
    "9": 233,
    "10": 360,
    "11": 397,
    "12": 238,
    "13": 441,
    "14": 567,
    "15": 257,
    "16": 328,
    "17": 394,
    "18": 376,
    "19": 425,
    "20": 411,
    "21": 307,
    "22": 386,
    "23": 541
  }
};
