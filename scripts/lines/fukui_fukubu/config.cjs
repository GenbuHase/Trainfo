// 福井鉄道福武線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "fukui_fukubu",
  "name": "福井鉄道福武線",
  "stationsFilePath": "src/data/lines/fukui_fukubu/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/fukui_fukubu/stationTimetables.json",
    "globalTimetable": "src/data/lines/fukui_fukubu/globalTimetable.json"
  },
  "stations": [
    {
      "id": "FKFB-01",
      "name": "たけふ新",
      "yahooStationId": "23828",
      "inGroupId": null,
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-02",
      "name": "北府",
      "yahooStationId": "23839",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-03",
      "name": "スポーツ公園",
      "yahooStationId": "29687",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-04",
      "name": "家久",
      "yahooStationId": "23766",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-05",
      "name": "サンドーム西",
      "yahooStationId": "23799",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-06",
      "name": "西鯖江",
      "yahooStationId": "23838",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-07",
      "name": "西山公園",
      "yahooStationId": "23845",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-08",
      "name": "水落",
      "yahooStationId": "23873",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-09",
      "name": "神明",
      "yahooStationId": "23824",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-10",
      "name": "鳥羽中",
      "yahooStationId": "23832",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-11",
      "name": "三十八社",
      "yahooStationId": "23814",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-12",
      "name": "泰澄の里",
      "yahooStationId": "29695",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-13",
      "name": "浅水",
      "yahooStationId": "23762",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-14",
      "name": "ハーモニーホール",
      "yahooStationId": "29223",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-15",
      "name": "清明",
      "yahooStationId": "29696",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-16",
      "name": "江端",
      "yahooStationId": "23788",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-17",
      "name": "ベル前",
      "yahooStationId": "23860",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-18",
      "name": "花堂",
      "yahooStationId": "23847",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-19",
      "name": "赤十字前",
      "yahooStationId": "23858",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-20",
      "name": "商工会議所前",
      "yahooStationId": "23805",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-21",
      "name": "足羽山公園口",
      "yahooStationId": "23808",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-22",
      "name": "福井城址大名町",
      "yahooStationId": "23820",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-23",
      "name": "仁愛女子高校",
      "yahooStationId": "23812",
      "inGroupId": "7600",
      "outGroupId": "7601"
    },
    {
      "id": "FKFB-24",
      "name": "田原町",
      "yahooStationId": "23830",
      "inGroupId": "7600",
      "outGroupId": null
    },
    {
      "id": "FKFB-25",
      "name": "福井駅",
      "yahooStationId": "23856",
      "inGroupId": "5160",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "express",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 76,
    "2": 125,
    "3": 94,
    "4": 165,
    "5": 133,
    "6": 90,
    "7": 138,
    "8": 137,
    "9": 126,
    "10": 122,
    "11": 141,
    "12": 106,
    "13": 107,
    "14": 119,
    "15": 92,
    "16": 87,
    "17": 100,
    "18": 107,
    "19": 82,
    "20": 69,
    "21": 90,
    "22": 72,
    "23": 94,
    "24": 165
  }
};
