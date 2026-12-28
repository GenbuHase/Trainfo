import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import type { LineId } from '../../../types';
import { getLine } from '../../../data/linesRegistry';
import { subscribeTimetableLoad } from '../../../data/timetableLoader';

interface StrokeStyle {
  color: string;
  weight: number;
  opacity: number;
  lineCap?: CanvasLineCap;
  lineJoin?: CanvasLineJoin;
  dashArray?: number[];
}

interface TriplePolylineOptions extends L.PolylineOptions {
  _tripleStrokes?: StrokeStyle[];
}

interface CanvasWithUpdatePoly extends L.Canvas {
  _drawing?: boolean;
  _ctx?: CanvasRenderingContext2D;
  _fillStroke: (ctx: CanvasRenderingContext2D, layer: L.Path) => void;
}

/**
 * 1本の L.polyline（L.LatLng / L.Point を1組だけ保持）に対して、
 * 白グロー・メインカラー・アクセント点線の3パスを同一 Canvas パスで描画するレンダラー。
 * 従来の3本別インスタンス方式に比べて、座標オブジェクト（L.LatLng / L.Point）と投影計算を1/3に削減する。
 */
function createTripleTrackCanvasRenderer(): L.Canvas {
  const TripleCanvas = L.Canvas.extend({
    _updatePoly(this: CanvasWithUpdatePoly, layer: L.Polyline, closed: boolean) {
      if (!this._drawing) return;
      const parts = (layer as unknown as { _parts?: L.Point[][] })._parts;
      const ctx = this._ctx;
      if (!parts || !parts.length || !ctx) return;

      ctx.beginPath();
      for (let i = 0; i < parts.length; i++) {
        const ring = parts[i];
        for (let j = 0; j < ring.length; j++) {
          const p = ring[j];
          if (j === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        if (closed) {
          ctx.closePath();
        }
      }

      const strokes = (layer.options as TriplePolylineOptions)._tripleStrokes;
      if (!strokes || strokes.length === 0) {
        this._fillStroke(ctx, layer);
        return;
      }

      ctx.save();
      for (let s = 0; s < strokes.length; s++) {
        const st = strokes[s];
        ctx.globalAlpha = st.opacity;
        ctx.lineWidth = st.weight;
        ctx.strokeStyle = st.color;
        ctx.lineCap = st.lineCap ?? 'butt';
        ctx.lineJoin = st.lineJoin ?? 'miter';
        ctx.setLineDash(st.dashArray ?? []);
        ctx.stroke();
      }
      ctx.restore();
    },
  });

  return new (TripleCanvas as unknown as new (options?: L.RendererOptions) => L.Canvas)({
    padding: 0.1,
  });
}

interface UseTrackPolylinesOptions {
  mapRef: React.RefObject<L.Map | null>;
  polylineLayerRef: React.RefObject<L.LayerGroup | null>;
  selectedLineIds: LineId[];
}

export function useTrackPolylines({
  mapRef,
  polylineLayerRef,
  selectedLineIds,
}: UseTrackPolylinesOptions) {
  // 軌道ジオメトリのオンデマンド遅延ロード完了時に再描画をトリガーするバージョン番号
  const [loadVersion, setLoadVersion] = useState(0);
  const rendererRef = useRef<L.Canvas | null>(null);
  const rendererMapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    return subscribeTimetableLoad(() => {
      setLoadVersion((v) => v + 1);
    });
  }, []);

  useEffect(() => {
    return () => {
      rendererRef.current?.remove();
      rendererRef.current = null;
      rendererMapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = polylineLayerRef.current;
    if (!map || !layer) return;

    if (!rendererRef.current || rendererMapRef.current !== map) {
      rendererRef.current?.remove();
      rendererRef.current = createTripleTrackCanvasRenderer();
      rendererMapRef.current = map;
    }
    const renderer = rendererRef.current;

    layer.clearLayers();

    for (const lineId of selectedLineIds) {
      const line = getLine(lineId);
      if (!line) continue;

      // 路線セグメントごとに座標配列を収集（分岐・支線に対応したマルチポリライン）
      const segmentCoords = line.trackSegments
        .map((seg) => seg.coordinates)
        .filter((c) => c && c.length >= 2);

      if (segmentCoords.length === 0) continue;

      const options: TriplePolylineOptions = {
        renderer,
        color: line.lineColor,
        weight: 8, // クリック判定・描画余白の最大太さに合わせる
        opacity: 0.95,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false,
        _tripleStrokes: [
          // 1. 白グロー線
          {
            color: '#ffffff',
            weight: 8,
            opacity: 0.8,
            lineCap: 'round',
            lineJoin: 'round',
          },
          // 2. メインライン
          {
            color: line.lineColor,
            weight: 5,
            opacity: 0.95,
            lineCap: 'round',
            lineJoin: 'round',
          },
          // 3. アクセント点線
          {
            color: line.accentColor || '#ffffff',
            weight: 2,
            opacity: 0.9,
            dashArray: [6, 12],
          },
        ],
      };

      layer.addLayer(L.polyline(segmentCoords, options));
    }

    return () => {
      layer.clearLayers();
    };
  }, [mapRef, polylineLayerRef, selectedLineIds, loadVersion]);
}
