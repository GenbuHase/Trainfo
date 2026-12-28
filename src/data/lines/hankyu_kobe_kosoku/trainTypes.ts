import type { TrainTypeConfig } from '../../../types';

export const HANKYU_KOBE_KOSOKU_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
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
  "semi_exp": {
    "key": "semi_exp",
    "name": "準急",
    "nameEn": "Semi Express",
    "shortName": "準急",
    "color": "#16a34a",
    "textColor": "#ffffff",
    "bgColor": "#16a34a",
    "borderColor": "#15803d"
  },
  "commuter_exp": {
    "key": "commuter_exp",
    "name": "通勤急行",
    "nameEn": "Commuter Express",
    "shortName": "通急",
    "color": "#0073bc",
    "textColor": "#ffffff",
    "bgColor": "#0073bc",
    "borderColor": "#0369a1"
  },
  "express": {
    "key": "express",
    "name": "急行",
    "nameEn": "Express",
    "shortName": "急行",
    "color": "#e65100",
    "textColor": "#ffffff",
    "bgColor": "#e65100",
    "borderColor": "#c2410c"
  },
  "semi_limited_exp": {
    "key": "semi_limited_exp",
    "name": "準特急",
    "nameEn": "Semi Limited Express",
    "shortName": "準特",
    "color": "#0284c7",
    "textColor": "#ffffff",
    "bgColor": "#0284c7",
    "borderColor": "#0369a1"
  },
  "limited_exp": {
    "key": "limited_exp",
    "name": "特急",
    "nameEn": "Limited Express",
    "shortName": "特急",
    "color": "#c8102e",
    "textColor": "#ffffff",
    "bgColor": "#c8102e",
    "borderColor": "#9b0c23"
  },
  "commuter_limited_exp": {
    "key": "commuter_limited_exp",
    "name": "通勤特急",
    "nameEn": "Commuter Limited Express",
    "shortName": "通特",
    "color": "#d32f2f",
    "textColor": "#ffffff",
    "bgColor": "#d32f2f",
    "borderColor": "#b71c1c"
  }
};
