// 京阪石山坂本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "keihan_ishiyama_sakamoto",
  "name": "京阪石山坂本線",
  "stationsFilePath": "src/data/lines/keihan_ishiyama_sakamoto/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/keihan_ishiyama_sakamoto/stationTimetables.json",
    "globalTimetable": "src/data/lines/keihan_ishiyama_sakamoto/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OTI-01",
      "name": "石山寺",
      "yahooStationId": "25483",
      "inGroupId": null,
      "outGroupId": "4111"
    },
    {
      "id": "OTI-02",
      "name": "唐橋前",
      "yahooStationId": "25505",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-03",
      "name": "京阪石山",
      "yahooStationId": "25516",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-04",
      "name": "粟津",
      "yahooStationId": "25479",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-05",
      "name": "瓦ヶ浜",
      "yahooStationId": "25508",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-06",
      "name": "中ノ庄",
      "yahooStationId": "25549",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-07",
      "name": "膳所本町",
      "yahooStationId": "25536",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-08",
      "name": "錦",
      "yahooStationId": "25554",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-09",
      "name": "京阪膳所",
      "yahooStationId": "25517",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-10",
      "name": "石場",
      "yahooStationId": "25480",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-11",
      "name": "島ノ関",
      "yahooStationId": "25531",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-12",
      "name": "びわ湖浜大津",
      "yahooStationId": "25556",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-13",
      "name": "三井寺",
      "yahooStationId": "25568",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-14",
      "name": "大津市役所前",
      "yahooStationId": "25563",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-15",
      "name": "京阪大津京",
      "yahooStationId": "25488",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-16",
      "name": "近江神宮前",
      "yahooStationId": "25491",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-17",
      "name": "南滋賀",
      "yahooStationId": "25575",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-18",
      "name": "滋賀里",
      "yahooStationId": "25527",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-19",
      "name": "穴太",
      "yahooStationId": "25476",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-20",
      "name": "松ノ馬場",
      "yahooStationId": "25567",
      "inGroupId": "4110",
      "outGroupId": "4111"
    },
    {
      "id": "OTI-21",
      "name": "坂本比叡山口",
      "yahooStationId": "25523",
      "inGroupId": "4110",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "快速特急": "rapid_limited_exp",
    "洛楽": "rapid_limited_exp",
    "ライナー": "limited_exp",
    "特急": "limited_exp",
    "通勤快急": "commuter_rapid_exp",
    "快速急行": "rapid_exp",
    "深夜急行": "midnight_exp",
    "急行": "express",
    "通勤準急": "semi_exp",
    "準急": "semi_exp",
    "区間急行": "section_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 110,
    "2": 115,
    "3": 108,
    "4": 74,
    "5": 71,
    "6": 81,
    "7": 74,
    "8": 86,
    "9": 117,
    "10": 88,
    "11": 107,
    "12": 84,
    "13": 109,
    "14": 89,
    "15": 91,
    "16": 140,
    "17": 113,
    "18": 202,
    "19": 171,
    "20": 91
  }
};
