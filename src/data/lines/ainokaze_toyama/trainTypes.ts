import type { TrainTypeConfig } from '../../../types';

export const AINOKAZE_TOYAMA_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
  "local": {
    "key": "local",
    "name": "普通",
    "nameEn": "Local",
    "shortName": "普通",
    "color": "#00a0e9",
    "textColor": "#ffffff",
    "bgColor": "#00a0e9",
    "borderColor": "#0284c7"
  },
  "rapid": {
    "key": "rapid",
    "name": "ライナー",
    "nameEn": "Ainokaze Liner",
    "shortName": "ライ",
    "color": "#009944",
    "textColor": "#ffffff",
    "bgColor": "#009944",
    "borderColor": "#15803d"
  }
};
