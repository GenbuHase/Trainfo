// JR山口線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_yamaguchi",
  "name": "JR山口線",
  "stationsFilePath": "src/data/lines/jr_yamaguchi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_yamaguchi/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_yamaguchi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRYG-01",
      "name": "新山口",
      "yahooStationId": "27468",
      "inGroupId": null,
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-02",
      "name": "周防下郷",
      "yahooStationId": "27511",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-03",
      "name": "上郷",
      "yahooStationId": "27476",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-04",
      "name": "仁保津",
      "yahooStationId": "27547",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-05",
      "name": "大歳",
      "yahooStationId": "27465",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-06",
      "name": "矢原",
      "yahooStationId": "27582",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-07",
      "name": "湯田温泉",
      "yahooStationId": "27588",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-08",
      "name": "山口",
      "yahooStationId": "27583",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-09",
      "name": "上山口",
      "yahooStationId": "27477",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-10",
      "name": "宮野",
      "yahooStationId": "27575",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-11",
      "name": "仁保",
      "yahooStationId": "27546",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-12",
      "name": "篠目",
      "yahooStationId": "27500",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-13",
      "name": "長門峡",
      "yahooStationId": "27523",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-14",
      "name": "渡川",
      "yahooStationId": "27593",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-15",
      "name": "三谷",
      "yahooStationId": "27568",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-16",
      "name": "名草",
      "yahooStationId": "27540",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-17",
      "name": "地福",
      "yahooStationId": "27508",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-18",
      "name": "鍋倉",
      "yahooStationId": "27543",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-19",
      "name": "徳佐",
      "yahooStationId": "27527",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-20",
      "name": "船平山",
      "yahooStationId": "27562",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-21",
      "name": "津和野",
      "yahooStationId": "26996",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-22",
      "name": "青野山",
      "yahooStationId": "26916",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-23",
      "name": "日原",
      "yahooStationId": "27003",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-24",
      "name": "青原",
      "yahooStationId": "26917",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-25",
      "name": "東青原",
      "yahooStationId": "27013",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-26",
      "name": "石見横田",
      "yahooStationId": "26944",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-27",
      "name": "本俣賀",
      "yahooStationId": "27018",
      "inGroupId": "2130",
      "outGroupId": "2131"
    },
    {
      "id": "JRYG-28",
      "name": "益田",
      "yahooStationId": "27020",
      "inGroupId": "2130",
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
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 93,
    "2": 143,
    "3": 154,
    "4": 204,
    "5": 112,
    "6": 142,
    "7": 188,
    "8": 106,
    "9": 134,
    "10": 333,
    "11": 530,
    "12": 250,
    "13": 237,
    "14": 222,
    "15": 220,
    "16": 189,
    "17": 196,
    "18": 259,
    "19": 209,
    "20": 497,
    "21": 220,
    "22": 463,
    "23": 313,
    "24": 218,
    "25": 285,
    "26": 321,
    "27": 237
  }
};
