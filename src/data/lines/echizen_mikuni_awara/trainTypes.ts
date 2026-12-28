import type { TrainTypeConfig } from '../../../types';

export const ECHIZEN_MIKUNI_AWARA_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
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
  "rapid": {
    "key": "rapid",
    "name": "快速",
    "nameEn": "Rapid",
    "shortName": "快速",
    "color": "#3cb371",
    "textColor": "#ffffff",
    "bgColor": "#3cb371",
    "borderColor": "#15803d"
  }
};
