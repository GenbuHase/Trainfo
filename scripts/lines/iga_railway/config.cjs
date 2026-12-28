// 伊賀鉄道伊賀線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "iga_railway",
  "name": "伊賀鉄道伊賀線",
  "stationsFilePath": "src/data/lines/iga_railway/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/iga_railway/stationTimetables.json",
    "globalTimetable": "src/data/lines/iga_railway/globalTimetable.json"
  },
  "stations": [
    {
      "id": "IGR-01",
      "name": "伊賀上野",
      "yahooStationId": "25261",
      "inGroupId": null,
      "outGroupId": "6981"
    },
    {
      "id": "IGR-02",
      "name": "新居",
      "yahooStationId": "25416",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-03",
      "name": "西大手",
      "yahooStationId": "25419",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-04",
      "name": "上野市",
      "yahooStationId": "25293",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-05",
      "name": "広小路",
      "yahooStationId": "25436",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-06",
      "name": "茅町",
      "yahooStationId": "25327",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-07",
      "name": "桑町",
      "yahooStationId": "25349",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-08",
      "name": "四十九",
      "yahooStationId": "29794",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-09",
      "name": "猪田道",
      "yahooStationId": "25289",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-10",
      "name": "市部",
      "yahooStationId": "25291",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-11",
      "name": "依那古",
      "yahooStationId": "25292",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-12",
      "name": "丸山",
      "yahooStationId": "25447",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-13",
      "name": "上林",
      "yahooStationId": "25294",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-14",
      "name": "比土",
      "yahooStationId": "25433",
      "inGroupId": "6980",
      "outGroupId": "6981"
    },
    {
      "id": "IGR-15",
      "name": "伊賀神戸",
      "yahooStationId": "25262",
      "inGroupId": "6980",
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
    "1": 91,
    "2": 244,
    "3": 78,
    "4": 66,
    "5": 83,
    "6": 101,
    "7": 89,
    "8": 163,
    "9": 143,
    "10": 147,
    "11": 145,
    "12": 126,
    "13": 226,
    "14": 100
  }
};
