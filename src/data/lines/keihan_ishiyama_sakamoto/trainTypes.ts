import type { TrainTypeConfig } from '../../../types';

export const KEIHAN_ISHIYAMA_SAKAMOTO_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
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
  "section_exp": {
    "key": "section_exp",
    "name": "区間急行",
    "nameEn": "Sub Express",
    "shortName": "区急",
    "color": "#16a34a",
    "textColor": "#ffffff",
    "bgColor": "#16a34a",
    "borderColor": "#15803d"
  },
  "semi_exp": {
    "key": "semi_exp",
    "name": "準急",
    "nameEn": "Semi Express",
    "shortName": "準急",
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
  "commuter_rapid_exp": {
    "key": "commuter_rapid_exp",
    "name": "通勤快急",
    "nameEn": "Commuter Rapid Express",
    "shortName": "通快",
    "color": "#9333ea",
    "textColor": "#ffffff",
    "bgColor": "#9333ea",
    "borderColor": "#7e22ce"
  },
  "rapid_exp": {
    "key": "rapid_exp",
    "name": "快速急行",
    "nameEn": "Rapid Express",
    "shortName": "快急",
    "color": "#6f42c1",
    "textColor": "#ffffff",
    "bgColor": "#6f42c1",
    "borderColor": "#553c9a"
  },
  "midnight_exp": {
    "key": "midnight_exp",
    "name": "深夜急行",
    "nameEn": "Midnight Express",
    "shortName": "深急",
    "color": "#1e3a8a",
    "textColor": "#ffffff",
    "bgColor": "#1e3a8a",
    "borderColor": "#172554"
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
  "rapid_limited_exp": {
    "key": "rapid_limited_exp",
    "name": "快速特急",
    "nameEn": "Rapid Limited Express",
    "shortName": "快特",
    "color": "#9b0c23",
    "textColor": "#ffffff",
    "bgColor": "#9b0c23",
    "borderColor": "#7f1d1d"
  }
};
