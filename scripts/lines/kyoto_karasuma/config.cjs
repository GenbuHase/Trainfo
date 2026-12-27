// 京都市営地下鉄烏丸線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kyoto_karasuma",
  "name": "京都市営地下鉄烏丸線",
  "stationsFilePath": "src/data/lines/kyoto_karasuma/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kyoto_karasuma/stationTimetables.json",
    "globalTimetable": "src/data/lines/kyoto_karasuma/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KYK-01",
      "name": "国際会館",
      "yahooStationId": "29181",
      "inGroupId": null,
      "outGroupId": "5561"
    },
    {
      "id": "KYK-02",
      "name": "松ヶ崎",
      "yahooStationId": "29182",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-03",
      "name": "北山",
      "yahooStationId": "25641",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-04",
      "name": "北大路",
      "yahooStationId": "25639",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-05",
      "name": "鞍馬口",
      "yahooStationId": "25656",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-06",
      "name": "今出川",
      "yahooStationId": "25598",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-07",
      "name": "丸太町",
      "yahooStationId": "25767",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-08",
      "name": "烏丸御池",
      "yahooStationId": "25607",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-09",
      "name": "四条",
      "yahooStationId": "25681",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-10",
      "name": "五条",
      "yahooStationId": "25670",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-11",
      "name": "京都",
      "yahooStationId": "25647",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-12",
      "name": "九条",
      "yahooStationId": "25651",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-13",
      "name": "十条",
      "yahooStationId": "25694",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-14",
      "name": "くいな橋",
      "yahooStationId": "25650",
      "inGroupId": "5560",
      "outGroupId": "5561"
    },
    {
      "id": "KYK-15",
      "name": "竹田",
      "yahooStationId": "25701",
      "inGroupId": "5560",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "express",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 168,
    "2": 119,
    "3": 115,
    "4": 103,
    "5": 106,
    "6": 164,
    "7": 81,
    "8": 114,
    "9": 104,
    "10": 118,
    "11": 99,
    "12": 94,
    "13": 136,
    "14": 88
  }
};
