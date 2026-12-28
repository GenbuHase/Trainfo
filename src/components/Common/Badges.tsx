import React from 'react';
import type { TrainTypeKey, LineId, CustomTrainTypeConfig } from '../../types';
import { getTrainTypeConfig } from '../../data/linesRegistry';

interface StationBadgeColor {
  borderColor: string;
  prefixColor: string;
  numColor: string;
}

const STATION_BADGE_COLORS: Record<string, StationBadgeColor> = {
  // 東武東上線・越生線
  TJ: {
    borderColor: '#004098',
    prefixColor: '#ed6d00',
    numColor: '#004098',
  },
  // 東武スカイツリーライン・亀戸線・大師線
  TS: {
    borderColor: '#004098',
    prefixColor: '#226bb8',
    numColor: '#004098',
  },
  // 東武伊勢崎線・佐野線・小泉線・桐生線
  TI: {
    borderColor: '#004098',
    prefixColor: '#e40012',
    numColor: '#004098',
  },
  // 東武日光線・宇都宮線・鬼怒川線
  TN: {
    borderColor: '#004098',
    prefixColor: '#f6a202',
    numColor: '#004098',
  },
  // 東武アーバンパークライン（野田線）
  TD: {
    borderColor: '#004098',
    prefixColor: '#41b3e5',
    numColor: '#004098',
  },
  // JR埼京線・JR川越線
  JA: {
    borderColor: '#00ac84',
    prefixColor: '#00ac84',
    numColor: '#007060',
  },
  // JR武蔵野線
  JM: {
    borderColor: '#eb5c01',
    prefixColor: '#eb5c01',
    numColor: '#c83e0c',
  },
  // JR京葉線
  JE: {
    borderColor: '#cf1225',
    prefixColor: '#cf1225',
    numColor: '#a11820',
  },
  // JR山手線
  JY: {
    borderColor: '#80c241',
    prefixColor: '#80c241',
    numColor: '#598c25',
  },
  // JR中央・総武線各駅停車
  JB: {
    borderColor: '#ffd400',
    prefixColor: '#ffd400',
    numColor: '#8a7500',
  },
  // JR横浜線
  JH: {
    borderColor: '#80c241',
    prefixColor: '#80c241',
    numColor: '#598c25',
  },
  // JR南武線
  JN: {
    borderColor: '#ffd400',
    prefixColor: '#ffd400',
    numColor: '#8a7500',
  },
  // JR鶴見線
  JI: {
    borderColor: '#ffd400',
    prefixColor: '#ffd400',
    numColor: '#8a7500',
  },
  // JR中央線
  JC: {
    borderColor: '#eb5c01',
    prefixColor: '#eb5c01',
    numColor: '#b83b00',
  },
  // JR宇都宮線・高崎線 (大宮地上ホーム)
  JU: {
    borderColor: '#f68b1e',
    prefixColor: '#f68b1e',
    numColor: '#cc6600',
  },
  // JR京浜東北線
  JK: {
    borderColor: '#00a7e3',
    prefixColor: '#00a7e3',
    numColor: '#007aa8',
  },
  // JR湘南新宿ライン
  JS: {
    borderColor: '#de0515',
    prefixColor: '#de0515',
    numColor: '#ad1117',
  },
  // つくばエクスプレス (首都圏新都市鉄道)
  TX: {
    borderColor: '#003b83',
    prefixColor: '#d20012',
    numColor: '#003b83',
  },
  // 小田急小田原線
  OH: {
    borderColor: '#2288cc',
    prefixColor: '#2288cc',
    numColor: '#005b9e',
  },
  // 小田急江ノ島線
  OE: {
    borderColor: '#2288cc',
    prefixColor: '#2288cc',
    numColor: '#005b9e',
  },
  // 小田急多摩線
  OT: {
    borderColor: '#2288cc',
    prefixColor: '#2288cc',
    numColor: '#005b9e',
  },
  // 東京臨海高速鉄道りんかい線
  R: {
    borderColor: '#00418e',
    prefixColor: '#00418e',
    numColor: '#00418e',
  },
  // 東京メトロ有楽町線
  Y: {
    borderColor: '#c1a470',
    prefixColor: '#c1a470',
    numColor: '#8c6e3b',
  },
  // 東京メトロ副都心線
  F: {
    borderColor: '#9c5e31',
    prefixColor: '#9c5e31',
    numColor: '#7a3e0c',
  },
  // 西武池袋線・西武有楽町線・西武秩父線
  SI: {
    borderColor: '#ff6600',
    prefixColor: '#ff6600',
    numColor: '#cc5200',
  },
  // 秩父鉄道秩父本線
  CR: {
    borderColor: '#01479d',
    prefixColor: '#01479d',
    numColor: '#005b94',
  },
  // 東急東横線
  TY: {
    borderColor: '#da0442',
    prefixColor: '#da0442',
    numColor: '#a80030',
  },
  // 横浜高速鉄道みなとみらい線
  MM: {
    borderColor: '#09357f',
    prefixColor: '#09357f',
    numColor: '#052254',
  },
  // 東急新横浜線
  SH: {
    borderColor: '#8a1186',
    prefixColor: '#8a1186',
    numColor: '#5c0859',
  },
  // 相模鉄道 (相鉄本線・いずみ野線・新横浜線)
  SO: {
    borderColor: '#041452',
    prefixColor: '#041452',
    numColor: '#020b2b',
  },
  // 東京メトロ千代田線
  C: {
    borderColor: '#00bb85',
    prefixColor: '#00bb85',
    numColor: '#008a62',
  },
  // 東京メトロ日比谷線
  H: {
    borderColor: '#9caeb7',
    prefixColor: '#9caeb7',
    numColor: '#60727b',
  },
  // 東京メトロ丸ノ内線
  M: {
    borderColor: '#e60012',
    prefixColor: '#e60012',
    numColor: '#b3000e',
  },
  Mb: {
    borderColor: '#e60012',
    prefixColor: '#e60012',
    numColor: '#b3000e',
  },
  m: {
    borderColor: '#e60012',
    prefixColor: '#e60012',
    numColor: '#b3000e',
  },
  // 東京メトロ半蔵門線
  Z: {
    borderColor: '#9b7cb6',
    prefixColor: '#9b7cb6',
    numColor: '#785694',
  },
  // 東京メトロ銀座線
  G: {
    borderColor: '#f39700',
    prefixColor: '#f39700',
    numColor: '#b87200',
  },
  // 東京メトロ南北線
  N: {
    borderColor: '#00ac9a',
    prefixColor: '#00ac9a',
    numColor: '#008274',
  },
  // 東京メトロ東西線
  T: {
    borderColor: '#00a7db',
    prefixColor: '#00a7db',
    numColor: '#007ea6',
  },
  // JR常磐線各駅停車
  JL: {
    borderColor: '#9e9e9f',
    prefixColor: '#9e9e9f',
    numColor: '#707071',
  },
  // JR常磐線快速
  JJ: {
    borderColor: '#00c18a',
    prefixColor: '#00c18a',
    numColor: '#00966b',
  },
  // JR東海道線・JR伊東線
  JT: {
    borderColor: '#f68b1e',
    prefixColor: '#f68b1e',
    numColor: '#cc6600',
  },
  // JR横須賀線・JR総武快速線
  JO: {
    borderColor: '#0074be',
    prefixColor: '#0074be',
    numColor: '#00558a',
  },
  // JR東海 東海道本線
  CA: {
    borderColor: '#ff7322',
    prefixColor: '#ff7322',
    numColor: '#cc5200',
  },
  // JR東海 身延線
  CC: {
    borderColor: '#931b2c',
    prefixColor: '#931b2c',
    numColor: '#70101d',
  },
  // JR東海 飯田線
  CD: {
    borderColor: '#228b22',
    prefixColor: '#228b22',
    numColor: '#176317',
  },
  // JR東海 武豊線
  CE: {
    borderColor: '#6f3c1d',
    prefixColor: '#6f3c1d',
    numColor: '#4f2710',
  },
  // JR東海 中央本線
  CF: {
    borderColor: '#187fc4',
    prefixColor: '#187fc4',
    numColor: '#0e5c91',
  },
  // JR東海 高山本線
  CG: {
    borderColor: '#9b1b30',
    prefixColor: '#9b1b30',
    numColor: '#731121',
  },
  // JR東海 太多線
  CI: {
    borderColor: '#d97706',
    prefixColor: '#d97706',
    numColor: '#a15500',
  },
  // JR東海 関西本線
  CJ: {
    borderColor: '#00a960',
    prefixColor: '#00a960',
    numColor: '#007542',
  },
  // 富士急行線
  FJ: {
    borderColor: '#0066b3',
    prefixColor: '#0066b3',
    numColor: '#0066b3',
  },
  // JR御殿場線
  CB: {
    borderColor: '#1b75bc',
    prefixColor: '#1b75bc',
    numColor: '#1b75bc',
  },
  // 伊豆急行線
  IZ: {
    borderColor: '#0099cc',
    prefixColor: '#0099cc',
    numColor: '#0099cc',
  },
  // 伊豆箱根鉄道駿豆線
  IS: {
    borderColor: '#0073be',
    prefixColor: '#0073be',
    numColor: '#0073be',
  },
  // JR西日本 アーバンネットワーク 東海道本線・山陽本線・北陸本線・赤穂線（琵琶湖線・JR京都線・JR神戸線）
  'JR-A': {
    borderColor: '#0072bc',
    prefixColor: '#0072bc',
    numColor: '#005a96',
  },
  // JR西日本 湖西線
  'JR-B': {
    borderColor: '#00a0e9',
    prefixColor: '#00a0e9',
    numColor: '#007ab8',
  },
  // JR西日本 草津線
  'JR-C': {
    borderColor: '#74a034',
    prefixColor: '#74a034',
    numColor: '#527521',
  },
  // JR西日本 奈良線
  'JR-D': {
    borderColor: '#996633',
    prefixColor: '#996633',
    numColor: '#6e4720',
  },
  // JR西日本 山陰本線・嵯峨野線
  'JR-E': {
    borderColor: '#884898',
    prefixColor: '#884898',
    numColor: '#653173',
  },
  // JR西日本 おおさか東線
  'JR-F': {
    borderColor: '#384c97',
    prefixColor: '#384c97',
    numColor: '#263469',
  },
  // JR西日本 福知山線・JR宝塚線
  'JR-G': {
    borderColor: '#fcc800',
    prefixColor: '#fcc800',
    numColor: '#9e7d00',
  },
  // JR西日本 JR東西線・学研都市線
  'JR-H': {
    borderColor: '#e85298',
    prefixColor: '#e85298',
    numColor: '#b83272',
  },
  // JR西日本 大阪環状線
  'JR-O': {
    borderColor: '#e72227',
    prefixColor: '#e72227',
    numColor: '#b01519',
  },
  // JR西日本 JRゆめ咲線（桜島線）
  'JR-P': {
    borderColor: '#001e62',
    prefixColor: '#001e62',
    numColor: '#00123d',
  },
  // JR西日本 関西本線（大和路線）
  'JR-Q': {
    borderColor: '#00a960',
    prefixColor: '#00a960',
    numColor: '#007542',
  },
  // JR西日本 阪和線
  'JR-R': {
    borderColor: '#f39800',
    prefixColor: '#f39800',
    numColor: '#b57100',
  },
  // JR西日本 関西空港線
  'JR-S': {
    borderColor: '#0072bc',
    prefixColor: '#0072bc',
    numColor: '#005287',
  },
  // JR西日本 和歌山線
  'JR-T': {
    borderColor: '#e60072',
    prefixColor: '#e60072',
    numColor: '#a80053',
  },
  // JR西日本 桜井線（万葉まほろば線）
  'JR-U': {
    borderColor: '#be0049',
    prefixColor: '#be0049',
    numColor: '#8a0035',
  },
  // JR西日本 紀勢本線（きのくに線）
  'JR-W': {
    borderColor: '#00a7db',
    prefixColor: '#00a7db',
    numColor: '#00779e',
  },
  // 都営地下鉄・都電・日暮里舎人ライナー
  A: { borderColor: '#e85298', prefixColor: '#e85298', numColor: '#b83272' },
  I: { borderColor: '#0079c2', prefixColor: '#0079c2', numColor: '#00558a' },
  S: { borderColor: '#6cbb5a', prefixColor: '#6cbb5a', numColor: '#489138' },
  E: { borderColor: '#b6007a', prefixColor: '#b6007a', numColor: '#850059' },
  SA: { borderColor: '#e60072', prefixColor: '#e60072', numColor: '#b30058' },
  NT: { borderColor: '#d83473', prefixColor: '#d83473', numColor: '#a82055' },
  // 京王電鉄
  KO: { borderColor: '#dd0077', prefixColor: '#dd0077', numColor: '#b0005e' },
  IN: { borderColor: '#1d2088', prefixColor: '#1d2088', numColor: '#13155c' },
  // 京成電鉄・北総・芝山
  KS: { borderColor: '#005aaa', prefixColor: '#005aaa', numColor: '#003d75' },
  HS: { borderColor: '#0080c6', prefixColor: '#0080c6', numColor: '#00558c' },
  SR: { borderColor: '#2957a4', prefixColor: '#2957a4', numColor: '#1b3b73' },
  // 京浜急行電鉄
  KK: { borderColor: '#e60012', prefixColor: '#e60012', numColor: '#b8000e' },
  // 西武鉄道（新宿線系統等）
  SS: { borderColor: '#00a7db', prefixColor: '#00a7db', numColor: '#007ea6' },
  ST: { borderColor: '#f5a200', prefixColor: '#f5a200', numColor: '#b87600' },
  SK: { borderColor: '#009944', prefixColor: '#009944', numColor: '#007032' },
  SW: { borderColor: '#ef7a00', prefixColor: '#ef7a00', numColor: '#b85a00' },
  SY: { borderColor: '#ff3333', prefixColor: '#ff3333', numColor: '#cc0000' },
  // 東急電鉄（目黒・田都・大井町・池上・多摩川・世田谷・こどもの国）
  MG: { borderColor: '#009cd2', prefixColor: '#009cd2', numColor: '#0074a0' },
  DT: { borderColor: '#20a288', prefixColor: '#20a288', numColor: '#147561' },
  OM: { borderColor: '#f18c43', prefixColor: '#f18c43', numColor: '#c46a25' },
  IK: { borderColor: '#ee86a7', prefixColor: '#ee86a7', numColor: '#b84b6e' },
  TM: { borderColor: '#ae0378', prefixColor: '#ae0378', numColor: '#800258' },
  SG: { borderColor: '#fcc70d', prefixColor: '#d4a300', numColor: '#8a6b00' },
  KD: { borderColor: '#0068b7', prefixColor: '#0068b7', numColor: '#004b85' },
  // 東葉高速鉄道
  TR: { borderColor: '#53b332', prefixColor: '#53b332', numColor: '#3a8420' },
  // 横浜市営・ゆりかもめ・モノレール・新交通・中小私鉄
  B: { borderColor: '#0071c5', prefixColor: '#0071c5', numColor: '#004e8a' },
  U: { borderColor: '#00b5ad', prefixColor: '#00b5ad', numColor: '#007a74' },
  MO: { borderColor: '#003686', prefixColor: '#003686', numColor: '#002255' },
  TT: { borderColor: '#ea5514', prefixColor: '#ea5514', numColor: '#b83c07' },
  CM: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#003d75' },
  SMR: { borderColor: '#e60012', prefixColor: '#e60012', numColor: '#b8000e' },
  NS: { borderColor: '#00896c', prefixColor: '#00896c', numColor: '#005e4a' },
  RN: { borderColor: '#ff6600', prefixColor: '#ff6600', numColor: '#cc5200' },
  EN: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005937' },
  ID: { borderColor: '#0073be', prefixColor: '#0073be', numColor: '#00528a' },
  AK: { borderColor: '#2e7d32', prefixColor: '#2e7d32', numColor: '#1b5e20' },
  BE: { borderColor: '#1a237e', prefixColor: '#1a237e', numColor: '#0d1454' },
  // 弘南鉄道大鰐線
  KW: { borderColor: '#d70a19', prefixColor: '#d70a19', numColor: '#a30712' },
};

// 他事業者と同記号（N/T/KK等）が重複する路線の路線ID別駅ナンバリング配色
const LINE_STATION_BADGE_COLORS: Partial<Record<string, StationBadgeColor>> = {
  sendai_subway_namboku: { borderColor: '#317c66', prefixColor: '#317c66', numColor: '#215948' },
  sendai_subway_tozai: { borderColor: '#00b1dd', prefixColor: '#00b1dd', numColor: '#007ca0' },
  konan_konan: { borderColor: '#000000', prefixColor: '#000000', numColor: '#1e293b' },
  konan_owani: { borderColor: '#d70a19', prefixColor: '#d70a19', numColor: '#a30712' },
  jr_kobe: { borderColor: '#0072bc', prefixColor: '#0072bc', numColor: '#005287' },
  jr_hanwa_hagoromo: { borderColor: '#f39800', prefixColor: '#f39800', numColor: '#af6d00' },
  toyama_chitetsu_tram: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  toyama_chitetsu_loop: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  toyama_chitetsu_toyamako: { borderColor: '#00a960', prefixColor: '#00a960', numColor: '#007a45' },
  fukui_fukubu: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  echizen_katsuyama_eiheiji: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  echizen_mikuni_awara: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  nagoya_higashiyama: { borderColor: '#fab123', prefixColor: '#fab123', numColor: '#b47f19' },
  nagoya_meijo: { borderColor: '#8f76d6', prefixColor: '#8f76d6', numColor: '#67559a' },
  nagoya_meiko: { borderColor: '#8f76d6', prefixColor: '#8f76d6', numColor: '#67559a' },
  nagoya_tsurumai: { borderColor: '#009bbf', prefixColor: '#009bbf', numColor: '#00708a' },
  nagoya_sakuradori: { borderColor: '#c9242f', prefixColor: '#c9242f', numColor: '#911a22' },
  nagoya_kamiiida: { borderColor: '#ee86a7', prefixColor: '#ee86a7', numColor: '#ab6078' },
  aonami: { borderColor: '#00418e', prefixColor: '#00418e', numColor: '#002f66' },
  linimo: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  shizutetsu: { borderColor: '#e60012', prefixColor: '#e60012', numColor: '#a6000d' },
  gakunan: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  aichi_loop: { borderColor: '#00a040', prefixColor: '#00a040', numColor: '#00732e' },
  entetsu: { borderColor: '#d32f2f', prefixColor: '#d32f2f', numColor: '#982222' },
  meitetsu_nagoya: { borderColor: '#d32f2f', prefixColor: '#d32f2f', numColor: '#982222' },
  meitetsu_toyokawa: { borderColor: '#d32f2f', prefixColor: '#d32f2f', numColor: '#982222' },
  meitetsu_nishio: { borderColor: '#6f42c1', prefixColor: '#6f42c1', numColor: '#50308b' },
  meitetsu_gamagori: { borderColor: '#6f42c1', prefixColor: '#6f42c1', numColor: '#50308b' },
  meitetsu_mikawa_yama: { borderColor: '#6f42c1', prefixColor: '#6f42c1', numColor: '#50308b' },
  meitetsu_mikawa_umi: { borderColor: '#6f42c1', prefixColor: '#6f42c1', numColor: '#50308b' },
  meitetsu_toyota: { borderColor: '#009cd2', prefixColor: '#009cd2', numColor: '#007097' },
  meitetsu_tokoname: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  meitetsu_airport: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  meitetsu_chikko: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  meitetsu_kowa: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  meitetsu_chita_new: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  meitetsu_seto: { borderColor: '#e60012', prefixColor: '#e60012', numColor: '#a6000d' },
  meitetsu_tsushima: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  meitetsu_bisai: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  meitetsu_inuyama: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  meitetsu_kakamigahara: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  meitetsu_hiromi: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  meitetsu_komaki: { borderColor: '#f38ca7', prefixColor: '#f38ca7', numColor: '#af6578' },
  meitetsu_takehana: { borderColor: '#d32f2f', prefixColor: '#d32f2f', numColor: '#982222' },
  meitetsu_hashima: { borderColor: '#d32f2f', prefixColor: '#d32f2f', numColor: '#982222' },
  osaka_metro_midosuji: { borderColor: '#e5171f', prefixColor: '#e5171f', numColor: '#a51116' },
  osaka_metro_tanimachi: { borderColor: '#522886', prefixColor: '#522886', numColor: '#3b1d60' },
  osaka_metro_yotsubashi: { borderColor: '#0078ba', prefixColor: '#0078ba', numColor: '#005686' },
  osaka_metro_chuo: { borderColor: '#019a66', prefixColor: '#019a66', numColor: '#016f49' },
  osaka_metro_sennichimae: { borderColor: '#e44d93', prefixColor: '#e44d93', numColor: '#a4376a' },
  osaka_metro_sakaisuji: { borderColor: '#814721', prefixColor: '#814721', numColor: '#5d3318' },
  osaka_metro_nagahori: { borderColor: '#a9cc51', prefixColor: '#a9cc51', numColor: '#7a933a' },
  osaka_metro_imazatosuji: { borderColor: '#ee7b1a', prefixColor: '#ee7b1a', numColor: '#ab5913' },
  osaka_metro_nanko: { borderColor: '#00a0de', prefixColor: '#00a0de', numColor: '#0073a0' },
  kyoto_karasuma: { borderColor: '#31a354', prefixColor: '#31a354', numColor: '#23753c' },
  kyoto_tozai: { borderColor: '#e9546b', prefixColor: '#e9546b', numColor: '#a83c4d' },
  kobe_seishin_yamate: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  kobe_hokushin: { borderColor: '#8d5025', prefixColor: '#8d5025', numColor: '#663a1b' },
  kobe_kaigan: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  kita_osaka_kyuko: { borderColor: '#8d5025', prefixColor: '#8d5025', numColor: '#663a1b' },
  osaka_monorail_main: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  osaka_monorail_saito: { borderColor: '#9b7cb6', prefixColor: '#9b7cb6', numColor: '#705983' },
  kobe_portliner: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  kobe_rokko_liner: { borderColor: '#f39800', prefixColor: '#f39800', numColor: '#af6d00' },
  hankai_hankai: { borderColor: '#2e7d32', prefixColor: '#2e7d32', numColor: '#215a24' },
  hankai_uemachi: { borderColor: '#2e7d32', prefixColor: '#2e7d32', numColor: '#215a24' },
  sanyo_main: { borderColor: '#e60012', prefixColor: '#e60012', numColor: '#a6000d' },
  sanyo_aboshi: { borderColor: '#e60012', prefixColor: '#e60012', numColor: '#a6000d' },
  shintetsu_kobe_kosoku: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  shintetsu_arima: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  shintetsu_sanda: { borderColor: '#d32f2f', prefixColor: '#d32f2f', numColor: '#982222' },
  shintetsu_koentoshi: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  shintetsu_ao: { borderColor: '#2e7d32', prefixColor: '#2e7d32', numColor: '#215a24' },
  noseden_myoken: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  noseden_nissei: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  randen_arashiyama: { borderColor: '#6f2c91', prefixColor: '#6f2c91', numColor: '#502068' },
  randen_kitano: { borderColor: '#6f2c91', prefixColor: '#6f2c91', numColor: '#502068' },
  eiden_eizan: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  eiden_kurama: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  tantetsu_miyafuku: { borderColor: '#003f8e', prefixColor: '#003f8e', numColor: '#002d66' },
  tantetsu_miyamai: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  tantetsu_miyatoyo: { borderColor: '#d32f2f', prefixColor: '#d32f2f', numColor: '#982222' },
  nankai_main: { borderColor: '#003f8e', prefixColor: '#003f8e', numColor: '#002d66' },
  nankai_airport: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  nankai_takashinohama: { borderColor: '#003f8e', prefixColor: '#003f8e', numColor: '#002d66' },
  nankai_tanagawa: { borderColor: '#003f8e', prefixColor: '#003f8e', numColor: '#002d66' },
  nankai_kada: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  nankai_wakayamako: { borderColor: '#003f8e', prefixColor: '#003f8e', numColor: '#002d66' },
  nankai_koya: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  nankai_shiomibashi: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  nankai_semboku: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  nankai_cable: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  hankyu_kobe: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hankyu_kobe_kosoku: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hankyu_itami: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hankyu_imazu_north: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hankyu_imazu_south: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hankyu_koyo: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hankyu_takarazuka: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  hankyu_minoo: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  hankyu_kyoto: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  hankyu_senri: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  hankyu_arashiyama: { borderColor: '#009944', prefixColor: '#009944', numColor: '#006e31' },
  hanshin_main: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hanshin_namba: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hanshin_mukogawa: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  hanshin_kobe_kosoku: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  keihan_main: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  keihan_oto: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  keihan_nakanoshima: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  keihan_katano: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  keihan_uji: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  keihan_keishin: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  keihan_ishiyama_sakamoto: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  keihan_cable: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  kintetsu_namba: { borderColor: '#c8102e', prefixColor: '#c8102e', numColor: '#900c21' },
  kintetsu_nara: { borderColor: '#c8102e', prefixColor: '#c8102e', numColor: '#900c21' },
  kintetsu_osaka: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  kintetsu_shigi: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  kintetsu_nagoya: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  kintetsu_yunoyama: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  kintetsu_suzuka: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  kintetsu_yamada: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  kintetsu_toba: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  kintetsu_shima: { borderColor: '#00a0e9', prefixColor: '#00a0e9', numColor: '#0073a8' },
  kintetsu_kyoto: { borderColor: '#f39800', prefixColor: '#f39800', numColor: '#af6d00' },
  kintetsu_kashihara: { borderColor: '#f39800', prefixColor: '#f39800', numColor: '#af6d00' },
  kintetsu_tenri: { borderColor: '#f39800', prefixColor: '#f39800', numColor: '#af6d00' },
  kintetsu_tawaramoto: { borderColor: '#16a34a', prefixColor: '#16a34a', numColor: '#107535' },
  kintetsu_ikoma: { borderColor: '#c8102e', prefixColor: '#c8102e', numColor: '#900c21' },
  kintetsu_keihanna: { borderColor: '#019a66', prefixColor: '#019a66', numColor: '#016f49' },
  kintetsu_minami_osaka: { borderColor: '#16a34a', prefixColor: '#16a34a', numColor: '#107535' },
  kintetsu_domyoji: { borderColor: '#16a34a', prefixColor: '#16a34a', numColor: '#107535' },
  kintetsu_nagano: { borderColor: '#16a34a', prefixColor: '#16a34a', numColor: '#107535' },
  kintetsu_gose: { borderColor: '#16a34a', prefixColor: '#16a34a', numColor: '#107535' },
  kintetsu_yoshino: { borderColor: '#16a34a', prefixColor: '#16a34a', numColor: '#107535' },
  kintetsu_ikoma_cable: { borderColor: '#e65100', prefixColor: '#e65100', numColor: '#a63a00' },
  kintetsu_nishishigi_cable: { borderColor: '#005bac', prefixColor: '#005bac', numColor: '#00427c' },
  okaden_higashiyama: { borderColor: '#0073bc', prefixColor: '#0073bc', numColor: '#005387' },
  okaden_seikibashi: { borderColor: '#f39800', prefixColor: '#f39800', numColor: '#af6d00' },
  hiroden_1: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  hiroden_2: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  hiroden_3: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  hiroden_5: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  hiroden_6: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  hiroden_7: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  hiroden_8: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
  hiroden_9: { borderColor: '#007f4e', prefixColor: '#007f4e', numColor: '#005b38' },
};


const DEFAULT_BADGE_COLOR: StationBadgeColor = {
  borderColor: '#64748b',
  prefixColor: '#64748b',
  numColor: '#334155',
};

// 駅ナンバリングバッジ (TJ-XX, JA-XX, JM-XX, JE-XX, JC-XX, JU-XX 等のマルチライン対応)
export const StationBadge: React.FC<{
  id?: string;
  stationNumber?: string;
  lineId?: LineId;
  size?: 'sm' | 'md' | 'lg';
}> = ({ id, stationNumber, lineId, size = 'md' }) => {
  const badgeId = stationNumber || id;
  if (!badgeId) return null;

  const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5 min-w-[38px]',
    md: 'text-xs px-2 py-0.5 min-w-[46px] font-bold',
    lg: 'text-sm px-2.5 py-1 min-w-[54px] font-bold',
  }[size];

  let prefix = '';
  let num = '';
  if (badgeId.startsWith('JR-')) {
    const jrMatch = badgeId.match(/^JR-([A-Z]+)(\d+)$/);
    if (jrMatch) {
      prefix = jrMatch[1];
      num = jrMatch[2];
    } else {
      const parts = badgeId.split('-');
      prefix = parts.slice(0, 2).join('-');
      num = parts.slice(2).join('-');
    }
  } else {
    const numOnlyMatch = badgeId.match(/^(\d+)$/);
    const alphaNumMatch = badgeId.match(/^([A-Za-z]+)-?(\d+.*)$/);
    if (numOnlyMatch) {
      prefix = '';
      num = numOnlyMatch[1];
    } else if (alphaNumMatch) {
      prefix = alphaNumMatch[1];
      num = alphaNumMatch[2];
    } else if (badgeId.includes('-')) {
      [prefix, num] = badgeId.split('-');
    } else {
      [prefix, num] = [badgeId.slice(0, 2), badgeId.slice(2)];
    }
  }
  const badgeColor =
    (lineId ? LINE_STATION_BADGE_COLORS[lineId] : null) ||
    (badgeId.startsWith('JR-') ? STATION_BADGE_COLORS[`JR-${prefix}`] : null) ||
    STATION_BADGE_COLORS[prefix] ||
    DEFAULT_BADGE_COLOR;

  const titleLabel = id || stationNumber || '';

  return (
    <span
      className={`inline-flex items-center justify-center font-mono rounded border-2 shadow-xs tracking-wider ${sizeClasses}`}
      style={{
        borderColor: badgeColor.borderColor,
        backgroundColor: '#ffffff',
        color: badgeColor.numColor,
      }}
      title={titleLabel ? `駅ナンバリング: ${titleLabel}` : undefined}
    >
      <span
        className="mr-0.5 font-black"
        style={{ color: badgeColor.prefixColor }}
      >
        {prefix}
      </span>
      <span>{num}</span>
    </span>
  );
};

// 列車種別バッジ (普通, 準急, 急行, 快速急行, 川越特急, TJライナー, 快速, 通勤快速, カスタム種別 等)
export const TrainTypeBadge: React.FC<{
  type: TrainTypeKey;
  size?: 'sm' | 'md' | 'lg';
  showFullName?: boolean;
  lineId?: LineId;
  customType?: CustomTrainTypeConfig;
}> = ({ type, size = 'md', showFullName = true, lineId, customType }) => {
  const config = getTrainTypeConfig(type, lineId, customType);

  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5 font-medium rounded',
    md: 'text-xs px-2 py-0.5 font-bold rounded',
    lg: 'text-sm px-2.5 py-1 font-bold rounded-md',
  }[size];

  return (
    <span
      className={`inline-flex items-center justify-center shadow-xs ${sizeClasses}`}
      style={{
        backgroundColor: config.bgColor,
        color: config.textColor || '#ffffff',
        border: `1px solid ${config.borderColor}`,
      }}
    >
      {showFullName ? config.name : config.shortName}
    </span>
  );
};
