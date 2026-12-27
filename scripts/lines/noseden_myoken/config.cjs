// 能勢電鉄妙見線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "noseden_myoken",
  "name": "能勢電鉄妙見線",
  "stationsFilePath": "src/data/lines/noseden_myoken/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/noseden_myoken/stationTimetables.json",
    "globalTimetable": "src/data/lines/noseden_myoken/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NS2-01",
      "name": "川西能勢口",
      "yahooStationId": "26326",
      "inGroupId": null,
      "outGroupId": "5721"
    },
    {
      "id": "NS2-02",
      "name": "絹延橋",
      "yahooStationId": "26335",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-03",
      "name": "滝山",
      "yahooStationId": "26432",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-04",
      "name": "鶯の森",
      "yahooStationId": "26288",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-05",
      "name": "鼓滝",
      "yahooStationId": "26453",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-06",
      "name": "多田",
      "yahooStationId": "26438",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-07",
      "name": "平野",
      "yahooStationId": "26526",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-08",
      "name": "一の鳥居",
      "yahooStationId": "26278",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-09",
      "name": "畦野",
      "yahooStationId": "26291",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-10",
      "name": "山下",
      "yahooStationId": "26582",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-11",
      "name": "笹部",
      "yahooStationId": "26369",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-12",
      "name": "光風台",
      "yahooStationId": "25932",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-13",
      "name": "ときわ台",
      "yahooStationId": "26072",
      "inGroupId": "5720",
      "outGroupId": "5721"
    },
    {
      "id": "NS2-14",
      "name": "妙見口",
      "yahooStationId": "26190",
      "inGroupId": "5720",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "特急": "limited_exp",
    "日生エクスプレス": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 125,
    "2": 109,
    "3": 78,
    "4": 91,
    "5": 84,
    "6": 110,
    "7": 133,
    "8": 94,
    "9": 109,
    "10": 54,
    "11": 167,
    "12": 104,
    "13": 104
  }
};
