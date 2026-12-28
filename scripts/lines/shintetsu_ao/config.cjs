// 神戸電鉄粟生線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "shintetsu_ao",
  "name": "神戸電鉄粟生線",
  "stationsFilePath": "src/data/lines/shintetsu_ao/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/shintetsu_ao/stationTimetables.json",
    "globalTimetable": "src/data/lines/shintetsu_ao/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBA-01",
      "name": "鈴蘭台",
      "yahooStationId": "26408",
      "inGroupId": null,
      "outGroupId": "5851"
    },
    {
      "id": "KBA-02",
      "name": "鈴蘭台西口",
      "yahooStationId": "26409",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-03",
      "name": "西鈴蘭台",
      "yahooStationId": "26483",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-04",
      "name": "藍那",
      "yahooStationId": "26243",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-05",
      "name": "木津",
      "yahooStationId": "26334",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-06",
      "name": "木幡",
      "yahooStationId": "26363",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-07",
      "name": "栄",
      "yahooStationId": "26366",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-08",
      "name": "押部谷",
      "yahooStationId": "26308",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-09",
      "name": "緑が丘",
      "yahooStationId": "26562",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-10",
      "name": "広野ゴルフ場前",
      "yahooStationId": "26530",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-11",
      "name": "志染",
      "yahooStationId": "26389",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-12",
      "name": "恵比須",
      "yahooStationId": "26294",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-13",
      "name": "三木上の丸",
      "yahooStationId": "26560",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-14",
      "name": "三木",
      "yahooStationId": "26558",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-15",
      "name": "大村",
      "yahooStationId": "26304",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-16",
      "name": "樫山",
      "yahooStationId": "26315",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-17",
      "name": "市場",
      "yahooStationId": "26280",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-18",
      "name": "小野",
      "yahooStationId": "26309",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-19",
      "name": "葉多",
      "yahooStationId": "26500",
      "inGroupId": "5850",
      "outGroupId": "5851"
    },
    {
      "id": "KBA-20",
      "name": "粟生",
      "yahooStationId": "26248",
      "inGroupId": "5850",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "準急": "semi_exp",
    "急行": "express",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 70,
    "2": 61,
    "3": 162,
    "4": 260,
    "5": 156,
    "6": 142,
    "7": 150,
    "8": 145,
    "9": 76,
    "10": 176,
    "11": 173,
    "12": 99,
    "13": 75,
    "14": 132,
    "15": 211,
    "16": 75,
    "17": 203,
    "18": 143,
    "19": 120
  }
};
