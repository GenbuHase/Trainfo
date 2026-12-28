// 近鉄橿原線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_kashihara",
  "name": "近鉄橿原線",
  "stationsFilePath": "src/data/lines/kintetsu_kashihara/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_kashihara/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_kashihara/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBH2-01",
      "name": "大和西大寺",
      "yahooStationId": "26707",
      "inGroupId": null,
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-02",
      "name": "尼ヶ辻",
      "yahooStationId": "26595",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-03",
      "name": "西ノ京",
      "yahooStationId": "26673",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-04",
      "name": "九条",
      "yahooStationId": "26629",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-05",
      "name": "近鉄郡山",
      "yahooStationId": "26624",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-06",
      "name": "筒井",
      "yahooStationId": "26662",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-07",
      "name": "平端",
      "yahooStationId": "26685",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-08",
      "name": "ファミリー公園前",
      "yahooStationId": "26686",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-09",
      "name": "結崎",
      "yahooStationId": "26712",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-10",
      "name": "石見",
      "yahooStationId": "26604",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-11",
      "name": "田原本",
      "yahooStationId": "26659",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-12",
      "name": "笠縫",
      "yahooStationId": "26616",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-13",
      "name": "新ノ口",
      "yahooStationId": "26677",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-14",
      "name": "大和八木",
      "yahooStationId": "26711",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-15",
      "name": "八木西口",
      "yahooStationId": "26702",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-16",
      "name": "畝傍御陵前",
      "yahooStationId": "26607",
      "inGroupId": "3830",
      "outGroupId": "3831"
    },
    {
      "id": "KBH2-17",
      "name": "橿原神宮前",
      "yahooStationId": "26618",
      "inGroupId": "3830",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 107,
    "2": 94,
    "3": 93,
    "4": 110,
    "5": 195,
    "6": 113,
    "7": 79,
    "8": 116,
    "9": 108,
    "10": 145,
    "11": 104,
    "12": 129,
    "13": 105,
    "14": 49,
    "15": 134,
    "16": 88
  }
};
