import type { TrainTypeConfig } from '../../../types';

export const MEITETSU_KAKAMIGAHARA_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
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
  "express": {
    "key": "express",
    "name": "急行",
    "nameEn": "Express",
    "shortName": "急行",
    "color": "#0073bc",
    "textColor": "#ffffff",
    "bgColor": "#0073bc",
    "borderColor": "#0369a1"
  },
  "rapid_exp": {
    "key": "rapid_exp",
    "name": "快速急行",
    "nameEn": "Rapid Express",
    "shortName": "快急",
    "color": "#005bac",
    "textColor": "#ffffff",
    "bgColor": "#005bac",
    "borderColor": "#003d75"
  },
  "limited_exp": {
    "key": "limited_exp",
    "name": "特急",
    "nameEn": "Limited Express",
    "shortName": "特急",
    "color": "#d32f2f",
    "textColor": "#ffffff",
    "bgColor": "#d32f2f",
    "borderColor": "#b71c1c"
  },
  "rapid_limited_exp": {
    "key": "rapid_limited_exp",
    "name": "快速特急",
    "nameEn": "Rapid Limited Express",
    "shortName": "快特",
    "color": "#c8102e",
    "textColor": "#ffffff",
    "bgColor": "#c8102e",
    "borderColor": "#9b0c23"
  },
  "mu_sky": {
    "key": "mu_sky",
    "name": "ミュースカイ",
    "nameEn": "μ-SKY",
    "shortName": "μ",
    "color": "#005bac",
    "textColor": "#ffffff",
    "bgColor": "#005bac",
    "borderColor": "#002b5c"
  }
};
