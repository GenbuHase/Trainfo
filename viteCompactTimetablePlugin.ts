import fs from 'node:fs/promises';
import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';

interface RawStop {
  stationId: string;
  arrivalTime?: string;
  departureTime?: string;
  isPassing?: boolean;
  trainNumber?: string;
}

interface RawTrip {
  isHoliday: boolean;
  stops?: RawStop[];
  [key: string]: unknown;
}

type CompactStopTuple =
  | [string, number, number]
  | [string, number, number, 0 | 1]
  | [string, number, number, 0 | 1, string];

function clockStringToRawSec(timeStr?: string): number {
  if (!timeStr) return -1;
  const parts = timeStr.split(':');
  if (parts.length < 2) return -1;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  const s = parts.length >= 3 ? Number(parts[2]) : 0;
  if (!Number.isFinite(h) || !Number.isFinite(m) || !Number.isFinite(s)) return -1;
  return h * 3600 + m * 60 + s;
}

function toCompactStop(stop: RawStop): CompactStopTuple {
  const arrSec = clockStringToRawSec(stop.arrivalTime);
  const depSec = clockStringToRawSec(stop.departureTime);
  const isPassing: 0 | 1 = stop.isPassing ? 1 : 0;
  if (stop.trainNumber) {
    return [stop.stationId, arrSec, depSec, isPassing, stop.trainNumber];
  }
  if (isPassing === 1) {
    return [stop.stationId, arrSec, depSec, 1];
  }
  return [stop.stationId, arrSec, depSec];
}

function convertTripsForDay(trips: RawTrip[], wantHoliday: boolean): string {
  const result: Array<Record<string, unknown>> = [];
  for (const trip of trips) {
    if (Boolean(trip.isHoliday) !== wantHoliday) continue;
    const rawStops = trip.stops || [];
    const compactStops: CompactStopTuple[] = new Array(rawStops.length);
    for (let i = 0; i < rawStops.length; i++) {
      compactStops[i] = toCompactStop(rawStops[i]);
    }
    result.push({
      ...trip,
      stops: compactStops,
    });
  }
  return JSON.stringify(result);
}

const COMPACT_ROUTE_RE = /\/compact-timetables\/([a-zA-Z0-9_-]+)\/(weekday|holiday)\.json(?:\?.*)?$/;

/**
 * 元データ src/data/lines/<lineId>/globalTimetable.json を変更せずに、
 * 平日/土休日へ物理分割＋stops タプル化（時刻の秒数整数化）＋minify して配信・出力する Vite プラグイン。
 */
export function compactTimetablePlugin(): Plugin {
  let rootDir = process.cwd();
  let outDir = 'dist';

  return {
    name: 'trainfo-compact-timetable',
    configResolved(config: ResolvedConfig) {
      rootDir = config.root;
      outDir = config.build.outDir;
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url || '';
        const match = COMPACT_ROUTE_RE.exec(url);
        if (!match) {
          next();
          return;
        }
        const [, lineId, day] = match;
        const srcPath = path.resolve(rootDir, 'src', 'data', 'lines', lineId, 'globalTimetable.json');
        try {
          const raw = await fs.readFile(srcPath, 'utf-8');
          const trips = JSON.parse(raw) as RawTrip[];
          const payload = convertTripsForDay(trips, day === 'holiday');
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          res.end(payload);
        } catch {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end('[]');
        }
      });
    },
    async writeBundle() {
      const linesDir = path.resolve(rootDir, 'src', 'data', 'lines');
      const targetRoot = path.resolve(rootDir, outDir, 'compact-timetables');
      const entries = await fs.readdir(linesDir, { withFileTypes: true });
      const lineIds = entries.filter((e) => e.isDirectory()).map((e) => e.name);

      // ビルド時ピークメモリを抑えるため、1路線ずつ逐次変換・出力する
      let generatedCount = 0;
      for (const lineId of lineIds) {
        const srcPath = path.join(linesDir, lineId, 'globalTimetable.json');
        let raw: string;
        try {
          raw = await fs.readFile(srcPath, 'utf-8');
        } catch {
          continue;
        }
        const trips = JSON.parse(raw) as RawTrip[];
        const lineOutDir = path.join(targetRoot, lineId);
        await fs.mkdir(lineOutDir, { recursive: true });
        await Promise.all([
          fs.writeFile(path.join(lineOutDir, 'weekday.json'), convertTripsForDay(trips, false), 'utf-8'),
          fs.writeFile(path.join(lineOutDir, 'holiday.json'), convertTripsForDay(trips, true), 'utf-8'),
        ]);
        generatedCount++;
      }
      console.log(`[compactTimetablePlugin] Generated compact weekday/holiday JSON for ${generatedCount} lines.`);
    },
  };
}
