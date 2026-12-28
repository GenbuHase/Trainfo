import type { TrainTypeConfig } from '../../../types';

export const HAPI_LINE_FUKUI_TRAIN_TYPES: Record<string, TrainTypeConfig> = {
  "local": {
    "key": "local",
    "name": "普通",
    "nameEn": "Local",
    "shortName": "普通",
    "color": "#e85298",
    "textColor": "#ffffff",
    "bgColor": "#e85298",
    "borderColor": "#be185d"
  },
  "rapid": {
    "key": "rapid",
    "name": "快速",
    "nameEn": "Rapid",
    "shortName": "快速",
    "color": "#00a08e",
    "textColor": "#ffffff",
    "bgColor": "#00a08e",
    "borderColor": "#0f766e"
  }
};
