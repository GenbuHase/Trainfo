// 名鉄河和線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_kowa",
  "name": "名鉄河和線",
  "stationsFilePath": "src/data/lines/meitetsu_kowa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_kowa/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_kowa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KC-01",
      "name": "太田川",
      "yahooStationId": "24845",
      "inGroupId": null,
      "outGroupId": "3601"
    },
    {
      "id": "KC-02",
      "name": "高横須賀",
      "yahooStationId": "25018",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-03",
      "name": "加木屋中ノ池",
      "yahooStationId": "29988",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-04",
      "name": "南加木屋",
      "yahooStationId": "25203",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-05",
      "name": "八幡新田",
      "yahooStationId": "25234",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-06",
      "name": "巽ヶ丘",
      "yahooStationId": "25022",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-07",
      "name": "白沢",
      "yahooStationId": "24976",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-08",
      "name": "坂部",
      "yahooStationId": "24946",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-09",
      "name": "阿久比",
      "yahooStationId": "24787",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-10",
      "name": "植大",
      "yahooStationId": "24824",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-11",
      "name": "半田口",
      "yahooStationId": "25108",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-12",
      "name": "住吉町",
      "yahooStationId": "25004",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-13",
      "name": "知多半田",
      "yahooStationId": "25036",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-14",
      "name": "成岩",
      "yahooStationId": "25081",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-15",
      "name": "青山",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "KC-16",
      "name": "上ゲ",
      "yahooStationId": "24788",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-17",
      "name": "知多武豊",
      "yahooStationId": "25035",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-18",
      "name": "富貴",
      "yahooStationId": "25134",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-19",
      "name": "河和口",
      "yahooStationId": "24928",
      "inGroupId": "3600",
      "outGroupId": "3601"
    },
    {
      "id": "KC-20",
      "name": "河和",
      "yahooStationId": "24927",
      "inGroupId": "3600",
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
    "1": 101,
    "2": 102,
    "3": 111,
    "4": 136,
    "5": 101,
    "6": 79,
    "7": 123,
    "8": 90,
    "9": 123,
    "10": 85,
    "11": 73,
    "12": 78,
    "13": 87,
    "14": 81,
    "15": 163,
    "16": 80,
    "17": 177,
    "18": 239,
    "19": 165
  }
};
