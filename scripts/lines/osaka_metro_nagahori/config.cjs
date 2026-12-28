// Osaka Metro長堀鶴見緑地線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_nagahori",
  "name": "Osaka Metro長堀鶴見緑地線",
  "stationsFilePath": "src/data/lines/osaka_metro_nagahori/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_nagahori/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_nagahori/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMN-01",
      "name": "大正",
      "yahooStationId": "26011",
      "inGroupId": null,
      "outGroupId": "4331"
    },
    {
      "id": "OMN-02",
      "name": "ドーム前千代崎",
      "yahooStationId": "29191",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-03",
      "name": "西長堀",
      "yahooStationId": "26109",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-04",
      "name": "西大橋",
      "yahooStationId": "29192",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-05",
      "name": "心斎橋",
      "yahooStationId": "25981",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-06",
      "name": "長堀橋",
      "yahooStationId": "26096",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-07",
      "name": "松屋町",
      "yahooStationId": "29156",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-08",
      "name": "谷町六丁目",
      "yahooStationId": "26033",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-09",
      "name": "玉造",
      "yahooStationId": "26035",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-10",
      "name": "森ノ宮",
      "yahooStationId": "26224",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-11",
      "name": "大阪ビジネスパーク",
      "yahooStationId": "29157",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-12",
      "name": "京橋",
      "yahooStationId": "25901",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-13",
      "name": "蒲生四丁目",
      "yahooStationId": "25896",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-14",
      "name": "今福鶴見",
      "yahooStationId": "25841",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-15",
      "name": "横堤",
      "yahooStationId": "26233",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-16",
      "name": "鶴見緑地",
      "yahooStationId": "26053",
      "inGroupId": "4330",
      "outGroupId": "4331"
    },
    {
      "id": "OMN-17",
      "name": "門真南",
      "yahooStationId": "29193",
      "inGroupId": "4330",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 92,
    "2": 99,
    "3": 96,
    "4": 68,
    "5": 91,
    "6": 78,
    "7": 70,
    "8": 148,
    "9": 98,
    "10": 164,
    "11": 81,
    "12": 161,
    "13": 150,
    "14": 150,
    "15": 130,
    "16": 157
  }
};
