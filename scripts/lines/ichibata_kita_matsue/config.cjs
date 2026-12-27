// 一畑電車北松江線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ichibata_kita_matsue",
  "name": "一畑電車北松江線",
  "stationsFilePath": "src/data/lines/ichibata_kita_matsue/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ichibata_kita_matsue/stationTimetables.json",
    "globalTimetable": "src/data/lines/ichibata_kita_matsue/globalTimetable.json"
  },
  "stations": [
    {
      "id": "IBK-01",
      "name": "電鉄出雲市",
      "yahooStationId": "26997",
      "inGroupId": null,
      "outGroupId": "6001"
    },
    {
      "id": "IBK-02",
      "name": "出雲科学館パークタウン前",
      "yahooStationId": "26992",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-03",
      "name": "大津町",
      "yahooStationId": "26950",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-04",
      "name": "武志",
      "yahooStationId": "26988",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-05",
      "name": "川跡",
      "yahooStationId": "26960",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-06",
      "name": "大寺",
      "yahooStationId": "26951",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-07",
      "name": "美談",
      "yahooStationId": "27024",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-08",
      "name": "旅伏",
      "yahooStationId": "26990",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-09",
      "name": "雲州平田",
      "yahooStationId": "27016",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-10",
      "name": "布崎",
      "yahooStationId": "27005",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-11",
      "name": "湖遊館新駅",
      "yahooStationId": "29062",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-12",
      "name": "園",
      "yahooStationId": "26983",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-13",
      "name": "一畑口",
      "yahooStationId": "26933",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-14",
      "name": "伊野灘",
      "yahooStationId": "26934",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-15",
      "name": "津ノ森",
      "yahooStationId": "26995",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-16",
      "name": "高ノ宮",
      "yahooStationId": "26984",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-17",
      "name": "松江フォーゲルパーク",
      "yahooStationId": "29368",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-18",
      "name": "秋鹿町",
      "yahooStationId": "26915",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-19",
      "name": "長江",
      "yahooStationId": "27000",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-20",
      "name": "朝日ヶ丘",
      "yahooStationId": "26919",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-21",
      "name": "松江イングリッシュガーデン前",
      "yahooStationId": "27017",
      "inGroupId": "6000",
      "outGroupId": "6001"
    },
    {
      "id": "IBK-22",
      "name": "松江しんじ湖温泉",
      "yahooStationId": "27022",
      "inGroupId": "6000",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "express",
    "特急": "limited_exp",
    "スーパーライナー": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 83,
    "2": 107,
    "3": 193,
    "4": 90,
    "5": 139,
    "6": 134,
    "7": 126,
    "8": 178,
    "9": 301,
    "10": 79,
    "11": 84,
    "12": 153,
    "13": 158,
    "14": 162,
    "15": 124,
    "16": 124,
    "17": 119,
    "18": 154,
    "19": 124,
    "20": 146,
    "21": 342
  }
};
