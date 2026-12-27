// 豊橋鉄道渥美線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "toyotetsu_atsumi",
  "name": "豊橋鉄道渥美線",
  "stationsFilePath": "src/data/lines/toyotetsu_atsumi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/toyotetsu_atsumi/stationTimetables.json",
    "globalTimetable": "src/data/lines/toyotetsu_atsumi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TTA-01",
      "name": "新豊橋",
      "yahooStationId": "24989",
      "inGroupId": null,
      "outGroupId": "5331"
    },
    {
      "id": "TTA-02",
      "name": "柳生橋",
      "yahooStationId": "25222",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-03",
      "name": "小池",
      "yahooStationId": "24921",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-04",
      "name": "愛知大学前",
      "yahooStationId": "25028",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-05",
      "name": "南栄",
      "yahooStationId": "25204",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-06",
      "name": "高師",
      "yahooStationId": "25015",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-07",
      "name": "芦原",
      "yahooStationId": "24791",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-08",
      "name": "植田",
      "yahooStationId": "24822",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-09",
      "name": "向ヶ丘",
      "yahooStationId": "25209",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-10",
      "name": "大清水",
      "yahooStationId": "24842",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-11",
      "name": "老津",
      "yahooStationId": "24839",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-12",
      "name": "杉山",
      "yahooStationId": "25003",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-13",
      "name": "やぐま台",
      "yahooStationId": "25224",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-14",
      "name": "豊島",
      "yahooStationId": "25054",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-15",
      "name": "神戸",
      "yahooStationId": "24897",
      "inGroupId": "5330",
      "outGroupId": "5331"
    },
    {
      "id": "TTA-16",
      "name": "三河田原",
      "yahooStationId": "25187",
      "inGroupId": "5330",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 112,
    "2": 83,
    "3": 99,
    "4": 85,
    "5": 118,
    "6": 114,
    "7": 117,
    "8": 95,
    "9": 146,
    "10": 228,
    "11": 189,
    "12": 139,
    "13": 167,
    "14": 156,
    "15": 100
  }
};
