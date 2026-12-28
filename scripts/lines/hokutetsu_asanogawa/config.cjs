// 北陸鉄道浅野川線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hokutetsu_asanogawa",
  "name": "北陸鉄道浅野川線",
  "stationsFilePath": "src/data/lines/hokutetsu_asanogawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hokutetsu_asanogawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/hokutetsu_asanogawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HTA-01",
      "name": "北鉄金沢",
      "yahooStationId": "23740",
      "inGroupId": null,
      "outGroupId": "5131"
    },
    {
      "id": "HTA-02",
      "name": "七ツ屋",
      "yahooStationId": "23715",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-03",
      "name": "上諸江",
      "yahooStationId": "23684",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-04",
      "name": "磯部",
      "yahooStationId": "23659",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-05",
      "name": "割出",
      "yahooStationId": "23759",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-06",
      "name": "三口",
      "yahooStationId": "23747",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-07",
      "name": "三ツ屋",
      "yahooStationId": "23748",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-08",
      "name": "大河端",
      "yahooStationId": "23670",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-09",
      "name": "北間",
      "yahooStationId": "23685",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-10",
      "name": "蚊爪",
      "yahooStationId": "23678",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-11",
      "name": "粟ケ崎",
      "yahooStationId": "23656",
      "inGroupId": "5130",
      "outGroupId": "5131"
    },
    {
      "id": "HTA-12",
      "name": "内灘",
      "yahooStationId": "23667",
      "inGroupId": "5130",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 82,
    "2": 116,
    "3": 91,
    "4": 89,
    "5": 69,
    "6": 88,
    "7": 81,
    "8": 94,
    "9": 65,
    "10": 92,
    "11": 73
  }
};
