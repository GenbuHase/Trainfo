// 名鉄瀬戸線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_seto",
  "name": "名鉄瀬戸線",
  "stationsFilePath": "src/data/lines/meitetsu_seto/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_seto/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_seto/globalTimetable.json"
  },
  "stations": [
    {
      "id": "ST-01",
      "name": "栄町",
      "yahooStationId": "24945",
      "inGroupId": null,
      "outGroupId": "3681"
    },
    {
      "id": "ST-02",
      "name": "東大手",
      "yahooStationId": "25111",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-03",
      "name": "清水",
      "yahooStationId": "24971",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-04",
      "name": "尼ヶ坂",
      "yahooStationId": "24799",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-05",
      "name": "森下",
      "yahooStationId": "25220",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-06",
      "name": "大曽根",
      "yahooStationId": "24844",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-07",
      "name": "矢田",
      "yahooStationId": "25226",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-08",
      "name": "守山自衛隊前",
      "yahooStationId": "25221",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-09",
      "name": "瓢箪山",
      "yahooStationId": "25109",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-10",
      "name": "小幡",
      "yahooStationId": "24860",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-11",
      "name": "喜多山",
      "yahooStationId": "24908",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-12",
      "name": "大森・金城学院前",
      "yahooStationId": "24850",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-13",
      "name": "印場",
      "yahooStationId": "29064",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-14",
      "name": "旭前",
      "yahooStationId": "24790",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-15",
      "name": "尾張旭",
      "yahooStationId": "24861",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-16",
      "name": "三郷",
      "yahooStationId": "24958",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-17",
      "name": "水野",
      "yahooStationId": "25198",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-18",
      "name": "新瀬戸",
      "yahooStationId": "24987",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-19",
      "name": "瀬戸市役所前",
      "yahooStationId": "25008",
      "inGroupId": "3680",
      "outGroupId": "3681"
    },
    {
      "id": "ST-20",
      "name": "尾張瀬戸",
      "yahooStationId": "24863",
      "inGroupId": "3680",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 114,
    "2": 64,
    "3": 56,
    "4": 82,
    "5": 67,
    "6": 93,
    "7": 84,
    "8": 66,
    "9": 88,
    "10": 108,
    "11": 71,
    "12": 113,
    "13": 79,
    "14": 118,
    "15": 117,
    "16": 136,
    "17": 71,
    "18": 63,
    "19": 95
  }
};
