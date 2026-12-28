import type { TrainTypeConfig } from '../../../types';

export const NANKAI_TAKASHINOHAMA_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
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
    "color": "#16a34a",
    "textColor": "#ffffff",
    "bgColor": "#16a34a",
    "borderColor": "#15803d"
  },
  "airport_exp": {
    "key": "airport_exp",
    "name": "空港急行",
    "nameEn": "Airport Express",
    "shortName": "空急",
    "color": "#e65100",
    "textColor": "#ffffff",
    "bgColor": "#e65100",
    "borderColor": "#c2410c"
  },
  "express": {
    "key": "express",
    "name": "急行",
    "nameEn": "Express",
    "shortName": "急行",
    "color": "#16a34a",
    "textColor": "#ffffff",
    "bgColor": "#16a34a",
    "borderColor": "#15803d"
  },
  "rapid_exp": {
    "key": "rapid_exp",
    "name": "快速急行",
    "nameEn": "Rapid Express",
    "shortName": "快急",
    "color": "#9333ea",
    "textColor": "#ffffff",
    "bgColor": "#9333ea",
    "borderColor": "#7e22ce"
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
  }
};
