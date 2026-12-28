// 近鉄南大阪線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_minami_osaka",
  "name": "近鉄南大阪線",
  "stationsFilePath": "src/data/lines/kintetsu_minami_osaka/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_minami_osaka/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_minami_osaka/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KFM-01",
      "name": "大阪阿部野橋",
      "yahooStationId": "25854",
      "inGroupId": null,
      "outGroupId": "3861"
    },
    {
      "id": "KFM-02",
      "name": "河堀口",
      "yahooStationId": "25937",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-03",
      "name": "北田辺",
      "yahooStationId": "25913",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-04",
      "name": "今川",
      "yahooStationId": "25838",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-05",
      "name": "針中野",
      "yahooStationId": "26133",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-06",
      "name": "矢田",
      "yahooStationId": "26228",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-07",
      "name": "河内天美",
      "yahooStationId": "25879",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-08",
      "name": "布忍",
      "yahooStationId": "26111",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-09",
      "name": "高見ノ里",
      "yahooStationId": "26020",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-10",
      "name": "河内松原",
      "yahooStationId": "25887",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-11",
      "name": "恵我ノ荘",
      "yahooStationId": "25849",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-12",
      "name": "高鷲",
      "yahooStationId": "26023",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-13",
      "name": "藤井寺",
      "yahooStationId": "26169",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-14",
      "name": "土師ノ里",
      "yahooStationId": "26126",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-15",
      "name": "道明寺",
      "yahooStationId": "26082",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-16",
      "name": "古市",
      "yahooStationId": "26174",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-17",
      "name": "駒ヶ谷",
      "yahooStationId": "25938",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-18",
      "name": "上ノ太子",
      "yahooStationId": "25877",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-19",
      "name": "二上山",
      "yahooStationId": "26675",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-20",
      "name": "二上神社口",
      "yahooStationId": "26676",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-21",
      "name": "当麻寺",
      "yahooStationId": "26652",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-22",
      "name": "磐城",
      "yahooStationId": "26603",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-23",
      "name": "尺土",
      "yahooStationId": "26642",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-24",
      "name": "高田市",
      "yahooStationId": "26654",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-25",
      "name": "浮孔",
      "yahooStationId": "26605",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-26",
      "name": "坊城",
      "yahooStationId": "26692",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-27",
      "name": "橿原神宮西口",
      "yahooStationId": "26617",
      "inGroupId": "3860",
      "outGroupId": "3861"
    },
    {
      "id": "KFM-28",
      "name": "橿原神宮前",
      "yahooStationId": "26618",
      "inGroupId": "3860",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "しまかぜ": "limited_exp",
    "ひのとり": "limited_exp",
    "アーバンライナー": "limited_exp",
    "青の交響曲": "limited_exp",
    "あをによし": "limited_exp",
    "伊勢志摩ライナー": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "区間急行": "section_exp",
    "準急": "semi_exp",
    "区間準急": "section_semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 79,
    "2": 87,
    "3": 67,
    "4": 84,
    "5": 97,
    "6": 153,
    "7": 87,
    "8": 62,
    "9": 82,
    "10": 110,
    "11": 88,
    "12": 78,
    "13": 134,
    "14": 60,
    "15": 134,
    "16": 113,
    "17": 141,
    "18": 286,
    "19": 87,
    "20": 142,
    "21": 67,
    "22": 82,
    "23": 140,
    "24": 110,
    "25": 89,
    "26": 125,
    "27": 90
  }
};
