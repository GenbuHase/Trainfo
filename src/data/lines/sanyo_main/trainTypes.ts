import type { TrainTypeConfig } from '../../../types';

export const SANYO_MAIN_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
  "local": {
    "key": "local",
    "name": "普通",
    "nameEn": "Local",
    "shortName": "普通",
    "color": "#475569",
    "textColor": "#ffffff",
    "bgColor": "#475569",
    "borderColor": "#334155"
  },
  "s_limited_exp": {
    "key": "s_limited_exp",
    "name": "S特急",
    "nameEn": "S Limited Express",
    "shortName": "S特",
    "color": "#16a34a",
    "textColor": "#ffffff",
    "bgColor": "#16a34a",
    "borderColor": "#15803d"
  },
  "limited_exp": {
    "key": "limited_exp",
    "name": "特急",
    "nameEn": "Limited Express",
    "shortName": "特急",
    "color": "#e60012",
    "textColor": "#ffffff",
    "bgColor": "#e60012",
    "borderColor": "#b8000e"
  },
  "direct_limited_exp": {
    "key": "direct_limited_exp",
    "name": "直通特急",
    "nameEn": "Direct Limited Express",
    "shortName": "直特",
    "color": "#e65100",
    "textColor": "#ffffff",
    "bgColor": "#e65100",
    "borderColor": "#c2410c"
  }
};
