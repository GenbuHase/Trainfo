// ハピラインふくい線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hapi_line_fukui",
  "name": "ハピラインふくい線",
  "stationsFilePath": "src/data/lines/hapi_line_fukui/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hapi_line_fukui/stationTimetables.json",
    "globalTimetable": "src/data/lines/hapi_line_fukui/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HLF-01",
      "name": "敦賀",
      "yahooStationId": "23831",
      "inGroupId": null,
      "outGroupId": "8661"
    },
    {
      "id": "HLF-02",
      "name": "南今庄",
      "yahooStationId": "23875",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-03",
      "name": "今庄",
      "yahooStationId": "23770",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-04",
      "name": "湯尾",
      "yahooStationId": "23879",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-05",
      "name": "南条",
      "yahooStationId": "23836",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-06",
      "name": "王子保",
      "yahooStationId": "23790",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-07",
      "name": "武生",
      "yahooStationId": "23827",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-08",
      "name": "鯖江",
      "yahooStationId": "23813",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-09",
      "name": "北鯖江",
      "yahooStationId": "23804",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-10",
      "name": "大土呂",
      "yahooStationId": "23793",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-11",
      "name": "越前花堂",
      "yahooStationId": "23786",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-12",
      "name": "福井",
      "yahooStationId": "23855",
      "inGroupId": null,
      "outGroupId": "8661"
    },
    {
      "id": "HLF-13",
      "name": "森田",
      "yahooStationId": "23878",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-14",
      "name": "春江",
      "yahooStationId": "23848",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-15",
      "name": "丸岡",
      "yahooStationId": "23867",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-16",
      "name": "芦原温泉",
      "yahooStationId": "23764",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-17",
      "name": "細呂木",
      "yahooStationId": "23862",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-18",
      "name": "牛ノ谷",
      "yahooStationId": "23772",
      "inGroupId": "8660",
      "outGroupId": "8661"
    },
    {
      "id": "HLF-19",
      "name": "大聖寺",
      "yahooStationId": "23703",
      "inGroupId": "8660",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 818,
    "2": 134,
    "3": 192,
    "4": 185,
    "5": 251,
    "6": 231,
    "7": 264,
    "8": 187,
    "9": 252,
    "10": 184,
    "11": 156,
    "12": 290,
    "13": 138,
    "14": 211,
    "15": 312,
    "16": 201,
    "17": 172,
    "18": 300
  }
};
