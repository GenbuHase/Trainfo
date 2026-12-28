// JR山陰本線（鳥取～米子） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_sanin_tottori_yonago",
  "name": "JR山陰本線（鳥取～米子）",
  "stationsFilePath": "src/data/lines/jr_sanin_tottori_yonago/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_sanin_tottori_yonago/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_sanin_tottori_yonago/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRSN2-01",
      "name": "鳥取",
      "yahooStationId": "26880",
      "inGroupId": null,
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-02",
      "name": "湖山",
      "yahooStationId": "26866",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-03",
      "name": "鳥取大学前",
      "yahooStationId": "29043",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-04",
      "name": "末恒",
      "yahooStationId": "26873",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-05",
      "name": "宝木",
      "yahooStationId": "26901",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-06",
      "name": "浜村",
      "yahooStationId": "26890",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-07",
      "name": "青谷",
      "yahooStationId": "26844",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-08",
      "name": "泊",
      "yahooStationId": "26882",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-09",
      "name": "松崎",
      "yahooStationId": "26902",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-10",
      "name": "倉吉",
      "yahooStationId": "26862",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-11",
      "name": "下北条",
      "yahooStationId": "26872",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-12",
      "name": "由良",
      "yahooStationId": "26910",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-13",
      "name": "浦安",
      "yahooStationId": "26852",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-14",
      "name": "八橋",
      "yahooStationId": "26907",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-15",
      "name": "赤碕",
      "yahooStationId": "26845",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-16",
      "name": "中山口",
      "yahooStationId": "26884",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-17",
      "name": "下市",
      "yahooStationId": "26871",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-18",
      "name": "御来屋",
      "yahooStationId": "26903",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-19",
      "name": "名和",
      "yahooStationId": "26886",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-20",
      "name": "大山口",
      "yahooStationId": "26877",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-21",
      "name": "淀江",
      "yahooStationId": "26911",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-22",
      "name": "伯耆大山",
      "yahooStationId": "26899",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-23",
      "name": "東山公園",
      "yahooStationId": "26896",
      "inGroupId": "1900",
      "outGroupId": "1901"
    },
    {
      "id": "JRSN2-24",
      "name": "米子",
      "yahooStationId": "26912",
      "inGroupId": "1900",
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
    "1": 270,
    "2": 93,
    "3": 229,
    "4": 315,
    "5": 193,
    "6": 316,
    "7": 340,
    "8": 343,
    "9": 316,
    "10": 301,
    "11": 314,
    "12": 352,
    "13": 132,
    "14": 237,
    "15": 264,
    "16": 151,
    "17": 360,
    "18": 91,
    "19": 259,
    "20": 255,
    "21": 324,
    "22": 193,
    "23": 117
  }
};
