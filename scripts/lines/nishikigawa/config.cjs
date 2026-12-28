// 錦川鉄道錦川清流線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nishikigawa",
  "name": "錦川鉄道錦川清流線",
  "stationsFilePath": "src/data/lines/nishikigawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nishikigawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/nishikigawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKG-01",
      "name": "川西",
      "yahooStationId": "27479",
      "inGroupId": null,
      "outGroupId": "6141"
    },
    {
      "id": "NKG-02",
      "name": "清流新岩国",
      "yahooStationId": "27567",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-03",
      "name": "守内かさ神",
      "yahooStationId": "27498",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-04",
      "name": "南河内",
      "yahooStationId": "27572",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-05",
      "name": "行波",
      "yahooStationId": "27586",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-06",
      "name": "北河内",
      "yahooStationId": "27481",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-07",
      "name": "椋野",
      "yahooStationId": "27576",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-08",
      "name": "南桑",
      "yahooStationId": "27541",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-09",
      "name": "根笠",
      "yahooStationId": "27548",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-10",
      "name": "河山",
      "yahooStationId": "27480",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-11",
      "name": "柳瀬",
      "yahooStationId": "27581",
      "inGroupId": "6140",
      "outGroupId": "6141"
    },
    {
      "id": "NKG-12",
      "name": "錦町",
      "yahooStationId": "27545",
      "inGroupId": "6140",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 264,
    "2": 147,
    "3": 280,
    "4": 156,
    "5": 240,
    "6": 320,
    "7": 209,
    "8": 201,
    "9": 296,
    "10": 234,
    "11": 156
  }
};
