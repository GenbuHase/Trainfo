import type { TrainTypeConfig } from '../../../types';

export const HANSHIN_KOBE_KOSOKU_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
  "local": {
    "key": "local",
    "name": "普通",
    "nameEn": "Local",
    "shortName": "普通",
    "color": "#0073bc",
    "textColor": "#ffffff",
    "bgColor": "#0073bc",
    "borderColor": "#0369a1"
  },
  "section_exp": {
    "key": "section_exp",
    "name": "区間急行",
    "nameEn": "Section Express",
    "shortName": "区急",
    "color": "#22c55e",
    "textColor": "#ffffff",
    "bgColor": "#22c55e",
    "borderColor": "#16a34a"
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
  "rapid_exp": {
    "key": "rapid_exp",
    "name": "快速急行",
    "nameEn": "Rapid Express",
    "shortName": "快急",
    "color": "#0284c7",
    "textColor": "#ffffff",
    "bgColor": "#0284c7",
    "borderColor": "#0369a1"
  },
  "section_limited_exp": {
    "key": "section_limited_exp",
    "name": "区間特急",
    "nameEn": "Section Limited Express",
    "shortName": "区特",
    "color": "#ea580c",
    "textColor": "#ffffff",
    "bgColor": "#ea580c",
    "borderColor": "#c2410c"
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
  "direct_limited_exp": {
    "key": "direct_limited_exp",
    "name": "直通特急",
    "nameEn": "Direct Limited Express",
    "shortName": "直特",
    "color": "#e60012",
    "textColor": "#ffffff",
    "bgColor": "#e60012",
    "borderColor": "#b8000e"
  }
};
