import type { TrainTypeConfig } from '../../../types';

export const TOYAMA_CHITETSU_TATEYAMA_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
  "local": {
    "key": "local",
    "name": "普通",
    "nameEn": "Local",
    "shortName": "普通",
    "color": "#2e7d32",
    "textColor": "#ffffff",
    "bgColor": "#2e7d32",
    "borderColor": "#1b5e20"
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
