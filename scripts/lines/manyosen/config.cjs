// 万葉線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "manyosen",
  "name": "万葉線",
  "stationsFilePath": "src/data/lines/manyosen/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/manyosen/stationTimetables.json",
    "globalTimetable": "src/data/lines/manyosen/globalTimetable.json"
  },
  "stations": [
    {
      "id": "MYS-01",
      "name": "高岡駅",
      "yahooStationId": "24699",
      "inGroupId": null,
      "outGroupId": "7591"
    },
    {
      "id": "MYS-02",
      "name": "末広町",
      "yahooStationId": "29641",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-03",
      "name": "片原町",
      "yahooStationId": "24656",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-04",
      "name": "坂下町",
      "yahooStationId": "24676",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-05",
      "name": "急患医療センター前",
      "yahooStationId": "24769",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-06",
      "name": "広小路",
      "yahooStationId": "24760",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-07",
      "name": "志貴野中学校前",
      "yahooStationId": "24682",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-08",
      "name": "市民病院前",
      "yahooStationId": "24686",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-09",
      "name": "江尻",
      "yahooStationId": "24643",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-10",
      "name": "旭ケ丘",
      "yahooStationId": "24615",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-11",
      "name": "荻布",
      "yahooStationId": "24650",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-12",
      "name": "新能町",
      "yahooStationId": "24690",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-13",
      "name": "米島口",
      "yahooStationId": "24779",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-14",
      "name": "能町口",
      "yahooStationId": "24744",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-15",
      "name": "新吉久",
      "yahooStationId": "24694",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-16",
      "name": "吉久",
      "yahooStationId": "24778",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-17",
      "name": "中伏木",
      "yahooStationId": "24728",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-18",
      "name": "六渡寺",
      "yahooStationId": "24780",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-19",
      "name": "庄川口",
      "yahooStationId": "24681",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-20",
      "name": "第一イン新湊 クロスベイ前",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "MYS-21",
      "name": "新町口",
      "yahooStationId": "24691",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-22",
      "name": "中新湊",
      "yahooStationId": "24726",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-23",
      "name": "東新湊",
      "yahooStationId": "24753",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-24",
      "name": "海王丸",
      "yahooStationId": "24654",
      "inGroupId": "7590",
      "outGroupId": "7591"
    },
    {
      "id": "MYS-25",
      "name": "越ノ潟",
      "yahooStationId": "24672",
      "inGroupId": "7590",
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
    "1": 86,
    "2": 60,
    "3": 56,
    "4": 109,
    "5": 69,
    "6": 92,
    "7": 79,
    "8": 132,
    "9": 63,
    "10": 100,
    "11": 80,
    "12": 87,
    "13": 175,
    "14": 105,
    "15": 144,
    "16": 158,
    "17": 92,
    "18": 130,
    "19": 153,
    "20": 121,
    "21": 117,
    "22": 180,
    "23": 123,
    "24": 125
  }
};
