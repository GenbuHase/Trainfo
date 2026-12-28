// 名古屋市営地下鉄鶴舞線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nagoya_tsurumai",
  "name": "名古屋市営地下鉄鶴舞線",
  "stationsFilePath": "src/data/lines/nagoya_tsurumai/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nagoya_tsurumai/stationTimetables.json",
    "globalTimetable": "src/data/lines/nagoya_tsurumai/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NGT-01",
      "name": "上小田井",
      "yahooStationId": "24882",
      "inGroupId": null,
      "outGroupId": "5411"
    },
    {
      "id": "NGT-02",
      "name": "庄内緑地公園",
      "yahooStationId": "24961",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-03",
      "name": "庄内通",
      "yahooStationId": "24960",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-04",
      "name": "浄心",
      "yahooStationId": "24995",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-05",
      "name": "浅間町",
      "yahooStationId": "25009",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-06",
      "name": "丸の内",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "NGT-07",
      "name": "伏見",
      "yahooStationId": "25137",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-08",
      "name": "大須観音",
      "yahooStationId": "24843",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-09",
      "name": "上前津",
      "yahooStationId": "24886",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-10",
      "name": "鶴舞",
      "yahooStationId": "25042",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-11",
      "name": "荒畑",
      "yahooStationId": "24801",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-12",
      "name": "御器所",
      "yahooStationId": "24941",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-13",
      "name": "川名",
      "yahooStationId": "24895",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-14",
      "name": "いりなか",
      "yahooStationId": "24818",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-15",
      "name": "八事",
      "yahooStationId": "25225",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-16",
      "name": "塩釜口",
      "yahooStationId": "24964",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-17",
      "name": "植田",
      "yahooStationId": "24823",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-18",
      "name": "原",
      "yahooStationId": "25106",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-19",
      "name": "平針",
      "yahooStationId": "25130",
      "inGroupId": "5410",
      "outGroupId": "5411"
    },
    {
      "id": "NGT-20",
      "name": "赤池",
      "yahooStationId": "24785",
      "inGroupId": "5410",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 148,
    "2": 148,
    "3": 148,
    "4": 118,
    "5": 129,
    "6": 85,
    "7": 108,
    "8": 111,
    "9": 100,
    "10": 135,
    "11": 96,
    "12": 152,
    "13": 100,
    "14": 134,
    "15": 148,
    "16": 134,
    "17": 100,
    "18": 118,
    "19": 125
  }
};
