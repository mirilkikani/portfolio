// The NO2 forecast on the Home page. Read from the public NRW Air Quality repo when the site is
// built, so visitors' browsers never contact GitHub (privacy), like the radar card.
// If GitHub does not answer or the file looks wrong, the saved copy is used. The page always
// shows the date that belongs to the numbers.
import saved from './air-forecast-fallback.json';

const URL_LIVE = 'https://raw.githubusercontent.com/mirilkikani/nrw-air-quality/live/web/src/data/forecast.json';

interface Forecast {
  day: string;
  stations: { code: string; name: string; no2: (number | null)[] }[];
}

export interface City {
  name: string;
  station: string;
  no2: number[]; // 24 values in µg/m³, German clock hours
}

// One station per city, close to traffic where there is one.
const picks = [
  ['Essen', 'DENW043'],
  ['Dortmund', 'DENW136'],
  ['Düsseldorf', 'DENW082'],
  ['Köln', 'DENW212'],
];

function toCities(f: Forecast): City[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.day)) throw new Error('forecast without a day');
  return picks.map(([name, code]) => {
    const s = f.stations.find((x) => x.code === code);
    const ok = s?.no2.length === 24 && s.no2.every((v) => typeof v === 'number' && v >= 0 && v < 500);
    if (!s || !ok) throw new Error(`no complete NO2 forecast for ${name}`);
    return { name, station: s.name, no2: s.no2 as number[] };
  });
}

// Sunrise and sunset in Essen as German clock hours (8.6 = 08:36), so the sky fits the season.
function sunTimes(day: string) {
  const rad = Math.PI / 180;
  const noonUtc = new Date(day + 'T12:00:00Z');
  const dayOfYear = (noonUtc.getTime() - Date.UTC(noonUtc.getUTCFullYear(), 0, 0)) / 864e5;
  const b = (360 / 365) * (dayOfYear - 81) * rad;
  const equationOfTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); // minutes
  const tilt = 23.45 * Math.sin(b) * rad;
  const lat = 51.45 * rad;
  const half = Math.acos((Math.sin(-0.833 * rad) - Math.sin(lat) * Math.sin(tilt)) / (Math.cos(lat) * Math.cos(tilt))) / rad / 15;
  const clock = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', hour12: false }).format(noonUtc));
  const noon = clock - equationOfTime / 60 - 7.01 / 15;
  return { rise: noon - half, set: noon + half };
}

async function load() {
  try {
    const r = await fetch(URL_LIVE, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
    const f = (await r.json()) as Forecast;
    return { day: f.day, cities: toCities(f) };
  } catch (e) {
    console.warn('[air forecast] using the saved copy:', e);
    return { day: saved.day, cities: toCities(saved) };
  }
}

const { day, cities } = await load();
export const air = {
  day,
  cities,
  ...sunTimes(day),
  niceDay: new Date(day + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
};
