// JR伯備線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_hakubi",
  "name": "JR伯備線",
  "stationsFilePath": "src/data/lines/jr_hakubi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_hakubi/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_hakubi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRV-01",
      "name": "倉敷",
      "yahooStationId": "27074",
      "inGroupId": null,
      "outGroupId": "2041"
    },
    {
      "id": "JRV-02",
      "name": "清音",
      "yahooStationId": "27070",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-03",
      "name": "総社",
      "yahooStationId": "27097",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-04",
      "name": "豪渓",
      "yahooStationId": "27082",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-05",
      "name": "日羽",
      "yahooStationId": "27143",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-06",
      "name": "美袋",
      "yahooStationId": "27167",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-07",
      "name": "備中広瀬",
      "yahooStationId": "27148",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-08",
      "name": "備中高梁",
      "yahooStationId": "27146",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-09",
      "name": "木野山",
      "yahooStationId": "27067",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-10",
      "name": "備中川面",
      "yahooStationId": "27144",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-11",
      "name": "方谷",
      "yahooStationId": "27160",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-12",
      "name": "井倉",
      "yahooStationId": "27037",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-13",
      "name": "石蟹",
      "yahooStationId": "27038",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-14",
      "name": "新見",
      "yahooStationId": "27121",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-15",
      "name": "布原",
      "yahooStationId": "27129",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-16",
      "name": "備中神代",
      "yahooStationId": "27145",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-17",
      "name": "足立",
      "yahooStationId": "27034",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-18",
      "name": "新郷",
      "yahooStationId": "27120",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-19",
      "name": "上石見",
      "yahooStationId": "26856",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-20",
      "name": "生山",
      "yahooStationId": "26870",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-21",
      "name": "上菅",
      "yahooStationId": "26857",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-22",
      "name": "黒坂",
      "yahooStationId": "26863",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-23",
      "name": "根雨",
      "yahooStationId": "26887",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-24",
      "name": "武庫",
      "yahooStationId": "26905",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-25",
      "name": "江尾",
      "yahooStationId": "26853",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-26",
      "name": "伯耆溝口",
      "yahooStationId": "26900",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-27",
      "name": "岸本",
      "yahooStationId": "26860",
      "inGroupId": "2040",
      "outGroupId": "2041"
    },
    {
      "id": "JRV-28",
      "name": "伯耆大山",
      "yahooStationId": "26899",
      "inGroupId": "2040",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "サンライズ瀬戸": "limited_exp",
    "サンライズ出雲": "limited_exp",
    "スーパーはくと": "limited_exp",
    "スーパーいなば": "limited_exp",
    "やくも": "limited_exp",
    "スーパーまつかぜ": "limited_exp",
    "スーパーおき": "limited_exp",
    "しおかぜ": "limited_exp",
    "南風": "limited_exp",
    "うずしお": "limited_exp",
    "はまかぜ": "limited_exp",
    "マリンライナー": "rapid",
    "シティライナー": "rapid",
    "アクアライナー": "rapid",
    "ことぶき": "rapid",
    "みよしライナー": "rapid",
    "サンライナー": "rapid",
    "快速": "rapid",
    "通勤ライナー": "rapid",
    "安芸路ライナー": "rapid",
    "とっとりライナー": "rapid",
    "代行バス": "substitution_bus",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 343,
    "2": 219,
    "3": 251,
    "4": 210,
    "5": 214,
    "6": 378,
    "7": 226,
    "8": 264,
    "9": 233,
    "10": 266,
    "11": 443,
    "12": 264,
    "13": 265,
    "14": 211,
    "15": 143,
    "16": 325,
    "17": 319,
    "18": 237,
    "19": 433,
    "20": 204,
    "21": 262,
    "22": 405,
    "23": 272,
    "24": 136,
    "25": 518,
    "26": 312,
    "27": 330
  }
};
