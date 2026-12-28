// えちぜん鉄道勝山永平寺線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "echizen_katsuyama_eiheiji",
  "name": "えちぜん鉄道勝山永平寺線",
  "stationsFilePath": "src/data/lines/echizen_katsuyama_eiheiji/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/echizen_katsuyama_eiheiji/stationTimetables.json",
    "globalTimetable": "src/data/lines/echizen_katsuyama_eiheiji/globalTimetable.json"
  },
  "stations": [
    {
      "id": "ECKE-01",
      "name": "福井",
      "yahooStationId": "23855",
      "inGroupId": null,
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-02",
      "name": "新福井",
      "yahooStationId": "23823",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-03",
      "name": "福井口",
      "yahooStationId": "23857",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-04",
      "name": "越前開発",
      "yahooStationId": "23776",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-05",
      "name": "越前新保",
      "yahooStationId": "23779",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-06",
      "name": "追分口",
      "yahooStationId": "23789",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-07",
      "name": "東藤島",
      "yahooStationId": "23851",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-08",
      "name": "越前島橋",
      "yahooStationId": "23777",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-09",
      "name": "観音町",
      "yahooStationId": "23801",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-10",
      "name": "松岡",
      "yahooStationId": "23866",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-11",
      "name": "志比堺",
      "yahooStationId": "23816",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-12",
      "name": "永平寺口",
      "yahooStationId": "23852",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-13",
      "name": "下志比",
      "yahooStationId": "23817",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-14",
      "name": "光明寺",
      "yahooStationId": "23809",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-15",
      "name": "轟",
      "yahooStationId": "23834",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-16",
      "name": "越前野中",
      "yahooStationId": "23785",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-17",
      "name": "山王",
      "yahooStationId": "23815",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-18",
      "name": "越前竹原",
      "yahooStationId": "23781",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-19",
      "name": "小舟渡",
      "yahooStationId": "23810",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-20",
      "name": "保田",
      "yahooStationId": "23863",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-21",
      "name": "発坂",
      "yahooStationId": "23861",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-22",
      "name": "比島",
      "yahooStationId": "23854",
      "inGroupId": "6830",
      "outGroupId": "6831"
    },
    {
      "id": "ECKE-23",
      "name": "勝山",
      "yahooStationId": "23796",
      "inGroupId": "6830",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 59,
    "2": 91,
    "3": 95,
    "4": 111,
    "5": 104,
    "6": 93,
    "7": 86,
    "8": 119,
    "9": 112,
    "10": 101,
    "11": 137,
    "12": 108,
    "13": 86,
    "14": 146,
    "15": 144,
    "16": 143,
    "17": 179,
    "18": 176,
    "19": 160,
    "20": 131,
    "21": 166,
    "22": 131
  }
};
