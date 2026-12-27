// JR七尾線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_nanao",
  "name": "JR七尾線",
  "stationsFilePath": "src/data/lines/jr_nanao/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_nanao/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_nanao/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRNN-01",
      "name": "津幡",
      "yahooStationId": "23706",
      "inGroupId": null,
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-02",
      "name": "中津幡",
      "yahooStationId": "23712",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-03",
      "name": "本津幡",
      "yahooStationId": "23741",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-04",
      "name": "能瀬",
      "yahooStationId": "23720",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-05",
      "name": "宇野気",
      "yahooStationId": "23668",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-06",
      "name": "横山",
      "yahooStationId": "23755",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-07",
      "name": "高松",
      "yahooStationId": "23700",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-08",
      "name": "免田",
      "yahooStationId": "23752",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-09",
      "name": "宝達",
      "yahooStationId": "23739",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-10",
      "name": "敷浪",
      "yahooStationId": "23693",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-11",
      "name": "南羽咋",
      "yahooStationId": "23750",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-12",
      "name": "羽咋",
      "yahooStationId": "23731",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-13",
      "name": "千路",
      "yahooStationId": "23704",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-14",
      "name": "金丸",
      "yahooStationId": "23682",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-15",
      "name": "能登部",
      "yahooStationId": "23725",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-16",
      "name": "良川",
      "yahooStationId": "23756",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-17",
      "name": "能登二宮",
      "yahooStationId": "23724",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-18",
      "name": "徳田",
      "yahooStationId": "23709",
      "inGroupId": "1550",
      "outGroupId": "1551"
    },
    {
      "id": "JRNN-19",
      "name": "七尾",
      "yahooStationId": "23714",
      "inGroupId": "1550",
      "outGroupId": null
    },
    {
      "id": "JRNN-20",
      "name": "和倉温泉",
      "yahooStationId": "23757",
      "inGroupId": null,
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "能登かがり火": "limited_exp",
    "サンダーバード": "limited_exp",
    "花嫁のれん": "limited_exp",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 135,
    "2": 87,
    "3": 164,
    "4": 262,
    "5": 222,
    "6": 191,
    "7": 249,
    "8": 226,
    "9": 237,
    "10": 190,
    "11": 219,
    "12": 276,
    "13": 259,
    "14": 258,
    "15": 206,
    "16": 173,
    "17": 201,
    "18": 346,
    "19": 351
  }
};
