// 名古屋市営地下鉄名城線 Yahoo! 設定（右回り・左回り両対応）
module.exports = {
  "lineId": "nagoya_meijo",
  "name": "名古屋市営地下鉄名城線",
  "stationsFilePath": "src/data/lines/nagoya_meijo/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nagoya_meijo/stationTimetables.json",
    "globalTimetable": "src/data/lines/nagoya_meijo/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NGM-01",
      "name": "金山",
      "yahooStationId": "24877",
      "inGroupId": "5390",
      "outGroupId": "5381"
    },
    {
      "id": "NGM-02",
      "name": "東別院",
      "yahooStationId": "25121",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-03",
      "name": "上前津",
      "yahooStationId": "24886",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-04",
      "name": "矢場町",
      "yahooStationId": "25230",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-05",
      "name": "栄",
      "yahooStationId": "24944",
      "inGroupId": "5380",
      "outGroupId": "5381"
    },
    {
      "id": "NGM-06",
      "name": "久屋大通",
      "yahooStationId": "25123",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-07",
      "name": "名古屋城",
      "yahooStationId": "24974",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-08",
      "name": "名城公園",
      "yahooStationId": "25211",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-09",
      "name": "黒川",
      "yahooStationId": "24917",
      "inGroupId": "5380",
      "outGroupId": "5381"
    },
    {
      "id": "NGM-10",
      "name": "志賀本通",
      "yahooStationId": "24965",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-11",
      "name": "平安通",
      "yahooStationId": "25150",
      "inGroupId": null,
      "outGroupId": "5381"
    },
    {
      "id": "NGM-12",
      "name": "大曽根",
      "yahooStationId": "24844",
      "inGroupId": "5380",
      "outGroupId": "5391"
    },
    {
      "id": "NGM-13",
      "name": "ナゴヤドーム前矢田",
      "yahooStationId": "29303",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-14",
      "name": "砂田橋",
      "yahooStationId": "29304",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-15",
      "name": "茶屋ヶ坂",
      "yahooStationId": "29473",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-16",
      "name": "自由ヶ丘",
      "yahooStationId": "29474",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-17",
      "name": "本山",
      "yahooStationId": "25218",
      "inGroupId": "5390",
      "outGroupId": "5391"
    },
    {
      "id": "NGM-18",
      "name": "名古屋大学",
      "yahooStationId": "29475",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-19",
      "name": "八事日赤",
      "yahooStationId": "29476",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-20",
      "name": "八事",
      "yahooStationId": "25225",
      "inGroupId": "5390",
      "outGroupId": "5391"
    },
    {
      "id": "NGM-21",
      "name": "総合リハビリセンター",
      "yahooStationId": "29477",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-22",
      "name": "瑞穂運動場東",
      "yahooStationId": "29478",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-23",
      "name": "新瑞橋",
      "yahooStationId": "24800",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-24",
      "name": "妙音通",
      "yahooStationId": "25171",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-25",
      "name": "堀田",
      "yahooStationId": "25160",
      "inGroupId": "5390",
      "outGroupId": "5391"
    },
    {
      "id": "NGM-26",
      "name": "熱田神宮伝馬町",
      "yahooStationId": "25045",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-27",
      "name": "熱田神宮西",
      "yahooStationId": "24998",
      "inGroupId": "5391",
      "outGroupId": null
    },
    {
      "id": "NGM-28",
      "name": "西高蔵",
      "yahooStationId": "25093",
      "inGroupId": "5391",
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
    "1": 111,
    "2": 114,
    "3": 89,
    "4": 100,
    "5": 67,
    "6": 117,
    "7": 124,
    "8": 116,
    "9": 125,
    "10": 95,
    "11": 97,
    "12": 96,
    "13": 125,
    "14": 113,
    "15": 137,
    "16": 150,
    "17": 131,
    "18": 132,
    "19": 120,
    "20": 128,
    "21": 136,
    "22": 144,
    "23": 93,
    "24": 96,
    "25": 139,
    "26": 109,
    "27": 111
  }
};
