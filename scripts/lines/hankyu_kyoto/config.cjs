// 阪急京都本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_kyoto",
  "name": "阪急京都本線",
  "stationsFilePath": "src/data/lines/hankyu_kyoto/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_kyoto/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_kyoto/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKK-01",
      "name": "大阪梅田",
      "yahooStationId": "25848",
      "inGroupId": null,
      "outGroupId": "4201"
    },
    {
      "id": "HKK-02",
      "name": "十三",
      "yahooStationId": "25985",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-03",
      "name": "南方",
      "yahooStationId": "26207",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-04",
      "name": "崇禅寺",
      "yahooStationId": "26009",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-05",
      "name": "淡路",
      "yahooStationId": "25816",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-06",
      "name": "上新庄",
      "yahooStationId": "25875",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-07",
      "name": "相川",
      "yahooStationId": "25799",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-08",
      "name": "正雀",
      "yahooStationId": "25958",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-09",
      "name": "摂津市",
      "yahooStationId": "29685",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-10",
      "name": "南茨木",
      "yahooStationId": "26204",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-11",
      "name": "茨木市",
      "yahooStationId": "25836",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-12",
      "name": "総持寺",
      "yahooStationId": "26008",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-13",
      "name": "富田",
      "yahooStationId": "26077",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-14",
      "name": "高槻市",
      "yahooStationId": "26019",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-15",
      "name": "上牧",
      "yahooStationId": "25895",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-16",
      "name": "水無瀬",
      "yahooStationId": "26202",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-17",
      "name": "大山崎",
      "yahooStationId": "25617",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-18",
      "name": "西山天王山",
      "yahooStationId": "29718",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-19",
      "name": "長岡天神",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HKK-20",
      "name": "西向日",
      "yahooStationId": "25739",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-21",
      "name": "東向日",
      "yahooStationId": "25747",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-22",
      "name": "洛西口",
      "yahooStationId": "29446",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-23",
      "name": "桂",
      "yahooStationId": "25624",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-24",
      "name": "西京極",
      "yahooStationId": "25736",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-25",
      "name": "西院",
      "yahooStationId": "25673",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-26",
      "name": "大宮",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HKK-27",
      "name": "烏丸",
      "yahooStationId": "25634",
      "inGroupId": "4200",
      "outGroupId": "4201"
    },
    {
      "id": "HKK-28",
      "name": "京都河原町",
      "yahooStationId": "25635",
      "inGroupId": "4200",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "通勤特急": "commuter_limited_exp",
    "特急": "limited_exp",
    "快速特急": "limited_exp",
    "準特急": "semi_limited_exp",
    "通勤急行": "commuter_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 8,
  "baseSectionSeconds": {
    "1": 154,
    "2": 124,
    "3": 90,
    "4": 89,
    "5": 136,
    "6": 73,
    "7": 157,
    "8": 109,
    "9": 142,
    "10": 133,
    "11": 106,
    "12": 92,
    "13": 213,
    "14": 274,
    "15": 72,
    "16": 141,
    "17": 170,
    "18": 106,
    "19": 137,
    "20": 110,
    "21": 91,
    "22": 126,
    "23": 141,
    "24": 126,
    "25": 114,
    "26": 88,
    "27": 73
  }
};
