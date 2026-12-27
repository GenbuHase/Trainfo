import type { TrainTypeConfig } from '../../../types';

export const WATARASE_KEIKOKU_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
  "local": {
    "key": "local",
    "name": "普通",
    "nameEn": "Local",
    "shortName": "普通",
    "color": "#d96b27",
    "textColor": "#ffffff",
    "bgColor": "#d96b27",
    "borderColor": "#b45309"
  },
  "rapid": {
    "key": "rapid",
    "name": "トロッコ",
    "nameEn": "Torokko",
    "shortName": "トロ",
    "color": "#7a1f1f",
    "textColor": "#ffffff",
    "bgColor": "#7a1f1f",
    "borderColor": "#5b1515"
  }
};
