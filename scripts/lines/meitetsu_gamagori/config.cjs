// 名鉄蒲郡線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_gamagori",
  "name": "名鉄蒲郡線",
  "stationsFilePath": "src/data/lines/meitetsu_gamagori/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_gamagori/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_gamagori/globalTimetable.json"
  },
  "stations": [
    {
      "id": "GM-01",
      "name": "吉良吉田",
      "yahooStationId": "24911",
      "inGroupId": null,
      "outGroupId": "3661"
    },
    {
      "id": "GM-02",
      "name": "三河鳥羽",
      "yahooStationId": "25190",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-03",
      "name": "西幡豆",
      "yahooStationId": "25096",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-04",
      "name": "東幡豆",
      "yahooStationId": "25119",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-05",
      "name": "こどもの国",
      "yahooStationId": "24934",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-06",
      "name": "西浦",
      "yahooStationId": "25088",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-07",
      "name": "形原",
      "yahooStationId": "24875",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-08",
      "name": "三河鹿島",
      "yahooStationId": "25181",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-09",
      "name": "蒲郡競艇場前",
      "yahooStationId": "24900",
      "inGroupId": "3660",
      "outGroupId": "3661"
    },
    {
      "id": "GM-10",
      "name": "蒲郡",
      "yahooStationId": "24899",
      "inGroupId": "3660",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "ミュースカイ": "mu_sky",
    "快速特急": "rapid_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 220,
    "2": 115,
    "3": 164,
    "4": 119,
    "5": 118,
    "6": 94,
    "7": 130,
    "8": 136,
    "9": 160
  }
};
