// 嵐電嵐山本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "randen_arashiyama",
  "name": "嵐電嵐山本線",
  "stationsFilePath": "src/data/lines/randen_arashiyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/randen_arashiyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/randen_arashiyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "RDA-01",
      "name": "四条大宮",
      "yahooStationId": "25682",
      "inGroupId": null,
      "outGroupId": "5541"
    },
    {
      "id": "RDA-02",
      "name": "西院",
      "yahooStationId": "25672",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-03",
      "name": "西大路三条",
      "yahooStationId": "25677",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-04",
      "name": "山ノ内",
      "yahooStationId": "25790",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-05",
      "name": "嵐電天神川",
      "yahooStationId": "29600",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-06",
      "name": "蚕ノ社",
      "yahooStationId": "25621",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-07",
      "name": "太秦広隆寺",
      "yahooStationId": "25604",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-08",
      "name": "帷子ノ辻",
      "yahooStationId": "25623",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-09",
      "name": "有栖川",
      "yahooStationId": "25592",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-10",
      "name": "車折神社",
      "yahooStationId": "25657",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-11",
      "name": "鹿王院",
      "yahooStationId": "25795",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-12",
      "name": "嵐電嵯峨",
      "yahooStationId": "25675",
      "inGroupId": "5540",
      "outGroupId": "5541"
    },
    {
      "id": "RDA-13",
      "name": "嵐山",
      "yahooStationId": "25591",
      "inGroupId": "5540",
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
    "1": 246,
    "2": 116,
    "3": 152,
    "4": 150,
    "5": 67,
    "6": 101,
    "7": 147,
    "8": 111,
    "9": 113,
    "10": 75,
    "11": 89,
    "12": 80
  }
};
