import type { TrainTypeConfig } from '../../../types';

export const OIGAWA_MAIN_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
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
  "express": {
    "key": "express",
    "name": "急行",
    "nameEn": "Express",
    "shortName": "急行",
    "color": "#1e3a8a",
    "textColor": "#ffffff",
    "bgColor": "#1e3a8a",
    "borderColor": "#172554"
  },
  "substitution_bus": {
    "key": "substitution_bus",
    "name": "代行バス",
    "nameEn": "Bus",
    "shortName": "バス",
    "color": "#d97706",
    "textColor": "#ffffff",
    "bgColor": "#d97706",
    "borderColor": "#b45309"
  }
};
