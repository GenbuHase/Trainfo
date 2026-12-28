import type { TrainTypeConfig } from '../../../types';

export const ISE_RAILWAY_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
  "local": {
    "key": "local",
    "name": "普通",
    "nameEn": "Local",
    "shortName": "普通",
    "color": "#e65100",
    "textColor": "#ffffff",
    "bgColor": "#e65100",
    "borderColor": "#c2410c"
  },
  "rapid_mie": {
    "key": "rapid_mie",
    "name": "快速みえ",
    "nameEn": "Rapid Mie",
    "shortName": "みえ",
    "color": "#ff7322",
    "textColor": "#ffffff",
    "bgColor": "#ff7322",
    "borderColor": "#c2410c"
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
  }
};
