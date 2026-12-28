// 大井川鐵道井川線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "oigawa_ikawa",
  "name": "大井川鐵道井川線",
  "stationsFilePath": "src/data/lines/oigawa_ikawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/oigawa_ikawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/oigawa_ikawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OIKI-01",
      "name": "千頭",
      "yahooStationId": "23570",
      "inGroupId": null,
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-02",
      "name": "川根両国",
      "yahooStationId": "23513",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-03",
      "name": "沢間",
      "yahooStationId": "23541",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-04",
      "name": "土本",
      "yahooStationId": "23588",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-05",
      "name": "川根小山",
      "yahooStationId": "23512",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-06",
      "name": "奥泉",
      "yahooStationId": "23494",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-07",
      "name": "アプトいちしろ",
      "yahooStationId": "23453",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-08",
      "name": "長島ダム",
      "yahooStationId": "23589",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-09",
      "name": "ひらんだ",
      "yahooStationId": "23616",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-10",
      "name": "奥大井湖上",
      "yahooStationId": "23495",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-11",
      "name": "接岨峡温泉",
      "yahooStationId": "23568",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-12",
      "name": "尾盛",
      "yahooStationId": "23499",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-13",
      "name": "閑蔵",
      "yahooStationId": "23514",
      "inGroupId": "5300",
      "outGroupId": "5301"
    },
    {
      "id": "OIKI-14",
      "name": "井川",
      "yahooStationId": "23457",
      "inGroupId": "5300",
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
    "1": 213,
    "2": 208,
    "3": 270,
    "4": 141,
    "5": 245,
    "6": 362,
    "7": 225,
    "8": 233,
    "9": 239,
    "10": 265,
    "11": 340,
    "12": 354,
    "13": 630
  }
};
