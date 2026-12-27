// 近鉄京都線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_kyoto",
  "name": "近鉄京都線",
  "stationsFilePath": "src/data/lines/kintetsu_kyoto/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_kyoto/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_kyoto/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBK-01",
      "name": "京都",
      "yahooStationId": "25647",
      "inGroupId": null,
      "outGroupId": "3821"
    },
    {
      "id": "KBK-02",
      "name": "東寺",
      "yahooStationId": "25718",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-03",
      "name": "十条",
      "yahooStationId": "25693",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-04",
      "name": "上鳥羽口",
      "yahooStationId": "25629",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-05",
      "name": "竹田",
      "yahooStationId": "25701",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-06",
      "name": "伏見",
      "yahooStationId": "25752",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-07",
      "name": "近鉄丹波橋",
      "yahooStationId": "25648",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-08",
      "name": "桃山御陵前",
      "yahooStationId": "25780",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-09",
      "name": "向島",
      "yahooStationId": "25776",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-10",
      "name": "小倉",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "KBK-11",
      "name": "伊勢田",
      "yahooStationId": "25594",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-12",
      "name": "大久保",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "KBK-13",
      "name": "久津川",
      "yahooStationId": "25653",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-14",
      "name": "寺田",
      "yahooStationId": "25716",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-15",
      "name": "富野荘",
      "yahooStationId": "25722",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-16",
      "name": "新田辺",
      "yahooStationId": "25690",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-17",
      "name": "興戸",
      "yahooStationId": "25664",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-18",
      "name": "三山木",
      "yahooStationId": "25774",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-19",
      "name": "近鉄宮津",
      "yahooStationId": "25649",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-20",
      "name": "狛田",
      "yahooStationId": "25667",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-21",
      "name": "新祝園",
      "yahooStationId": "25692",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-22",
      "name": "木津川台",
      "yahooStationId": "25644",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-23",
      "name": "山田川",
      "yahooStationId": "25789",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-24",
      "name": "高の原",
      "yahooStationId": "26655",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-25",
      "name": "平城",
      "yahooStationId": "26688",
      "inGroupId": "3820",
      "outGroupId": "3821"
    },
    {
      "id": "KBK-26",
      "name": "大和西大寺",
      "yahooStationId": "26707",
      "inGroupId": "3820",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "しまかぜ": "limited_exp",
    "ひのとり": "limited_exp",
    "アーバンライナー": "limited_exp",
    "青の交響曲": "limited_exp",
    "あをによし": "limited_exp",
    "伊勢志摩ライナー": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "区間急行": "section_exp",
    "準急": "semi_exp",
    "区間準急": "section_semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 67,
    "2": 64,
    "3": 78,
    "4": 88,
    "5": 97,
    "6": 80,
    "7": 58,
    "8": 146,
    "9": 182,
    "10": 97,
    "11": 72,
    "12": 89,
    "13": 101,
    "14": 109,
    "15": 149,
    "16": 110,
    "17": 103,
    "18": 68,
    "19": 99,
    "20": 155,
    "21": 114,
    "22": 86,
    "23": 113,
    "24": 172,
    "25": 77
  }
};
