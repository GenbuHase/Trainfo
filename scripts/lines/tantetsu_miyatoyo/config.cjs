// 京都丹後鉄道宮豊線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "tantetsu_miyatoyo",
  "name": "京都丹後鉄道宮豊線",
  "stationsFilePath": "src/data/lines/tantetsu_miyatoyo/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/tantetsu_miyatoyo/stationTimetables.json",
    "globalTimetable": "src/data/lines/tantetsu_miyatoyo/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KTR-T-01",
      "name": "宮津",
      "yahooStationId": "25773",
      "inGroupId": null,
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-02",
      "name": "天橋立",
      "yahooStationId": "25586",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-03",
      "name": "岩滝口",
      "yahooStationId": "25600",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-04",
      "name": "与謝野",
      "yahooStationId": "25742",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-05",
      "name": "京丹後大宮",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "KTR-T-06",
      "name": "峰山",
      "yahooStationId": "25770",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-07",
      "name": "網野",
      "yahooStationId": "25587",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-08",
      "name": "夕日ヶ浦木津温泉",
      "yahooStationId": "25642",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-09",
      "name": "小天橋",
      "yahooStationId": "25708",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-10",
      "name": "かぶと山",
      "yahooStationId": "25665",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-11",
      "name": "久美浜",
      "yahooStationId": "25654",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-12",
      "name": "コウノトリの郷",
      "yahooStationId": "26437",
      "inGroupId": "7950",
      "outGroupId": "7951"
    },
    {
      "id": "KTR-T-13",
      "name": "豊岡",
      "yahooStationId": "26460",
      "inGroupId": "7950",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid",
    "はしだて": "limited_exp",
    "たんごリレー": "limited_exp",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 234,
    "2": 228,
    "3": 190,
    "4": 367,
    "5": 407,
    "6": 458,
    "7": 382,
    "8": 335,
    "9": 217,
    "10": 184,
    "11": 554,
    "12": 181
  }
};
