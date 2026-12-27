// JR越美北線（九頭竜線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_etsumi_hoku",
  "name": "JR越美北線（九頭竜線）",
  "stationsFilePath": "src/data/lines/jr_etsumi_hoku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_etsumi_hoku/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_etsumi_hoku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JREH-01",
      "name": "越前花堂",
      "yahooStationId": "23786",
      "inGroupId": null,
      "outGroupId": "1571"
    },
    {
      "id": "JREH-02",
      "name": "六条",
      "yahooStationId": "23880",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-03",
      "name": "足羽",
      "yahooStationId": "23761",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-04",
      "name": "越前東郷",
      "yahooStationId": "23783",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-05",
      "name": "一乗谷",
      "yahooStationId": "23767",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-06",
      "name": "越前高田",
      "yahooStationId": "23780",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-07",
      "name": "市波",
      "yahooStationId": "23768",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-08",
      "name": "小和清水",
      "yahooStationId": "23811",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-09",
      "name": "美山",
      "yahooStationId": "23877",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-10",
      "name": "越前薬師",
      "yahooStationId": "23787",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-11",
      "name": "越前大宮",
      "yahooStationId": "23775",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-12",
      "name": "計石",
      "yahooStationId": "23846",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-13",
      "name": "牛ケ原",
      "yahooStationId": "23771",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-14",
      "name": "北大野",
      "yahooStationId": "23803",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-15",
      "name": "越前大野",
      "yahooStationId": "23774",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-16",
      "name": "越前田野",
      "yahooStationId": "23782",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-17",
      "name": "越前富田",
      "yahooStationId": "23784",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-18",
      "name": "下唯野",
      "yahooStationId": "23819",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-19",
      "name": "柿ケ島",
      "yahooStationId": "23795",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-20",
      "name": "勝原",
      "yahooStationId": "23798",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-21",
      "name": "越前下山",
      "yahooStationId": "23778",
      "inGroupId": "1570",
      "outGroupId": "1571"
    },
    {
      "id": "JREH-22",
      "name": "九頭竜湖",
      "yahooStationId": "23807",
      "inGroupId": "1570",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 221,
    "2": 150,
    "3": 181,
    "4": 214,
    "5": 220,
    "6": 124,
    "7": 185,
    "8": 234,
    "9": 187,
    "10": 231,
    "11": 213,
    "12": 281,
    "13": 183,
    "14": 180,
    "15": 257,
    "16": 144,
    "17": 246,
    "18": 110,
    "19": 229,
    "20": 558,
    "21": 281
  }
};
