import type { TrainTypeConfig } from '../../../types';

export const KINTETSU_NISHISHIGI_CABLE_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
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
  "section_semi_exp": {
    "key": "section_semi_exp",
    "name": "区間準急",
    "nameEn": "Section Semi Express",
    "shortName": "区準",
    "color": "#22c55e",
    "textColor": "#ffffff",
    "bgColor": "#22c55e",
    "borderColor": "#16a34a"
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
  "section_exp": {
    "key": "section_exp",
    "name": "区間急行",
    "nameEn": "Section Express",
    "shortName": "区急",
    "color": "#f39800",
    "textColor": "#ffffff",
    "bgColor": "#f39800",
    "borderColor": "#d97706"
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
    "color": "#c8102e",
    "textColor": "#ffffff",
    "bgColor": "#c8102e",
    "borderColor": "#9b0c23"
  },
  "limited_exp": {
    "key": "limited_exp",
    "name": "特急",
    "nameEn": "Limited Express",
    "shortName": "特急",
    "color": "#d97706",
    "textColor": "#ffffff",
    "bgColor": "#d97706",
    "borderColor": "#b45309"
  }
};
