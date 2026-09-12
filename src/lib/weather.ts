import { attraction } from '../config/attraction';

/**
 * 景点天气数据服务（服务端）。
 *
 * 设计要点：
 * 1. 只在服务端（构建期 / Worker 运行时）发起请求，浏览器端不直连任何第三方域名。
 * 2. 结果写入边缘缓存（Cloudflare Cache API），默认 15 分钟有效，避免重复回源。
 * 3. 任何异常都被吞掉并返回 `ok: false`，绝不让上游故障影响页面渲染。
 * 4. 对外只暴露本项目自定义的字段结构，页面中不出现任何数据来源说明。
 */

export type WeatherCurrent = {
  time: string;
  temp: number | null;
  apparent: number | null;
  code: number;
  humidity: number | null;
  precipitation: number | null;
  rain: number | null;
  showers: number | null;
  snowfall: number | null;
  windSpeed: number | null;
  windGust: number | null;
  windDirection: number | null;
  pressure: number | null;
  cloudCover: number | null;
  visibility: number | null;
  isDay: boolean;
};

export type WeatherDay = {
  date: string;
  code: number;
  tempMax: number | null;
  tempMin: number | null;
  precipitationSum: number | null;
  precipitationProbability: number | null;
  windMax: number | null;
  windGustMax: number | null;
  uvMax: number | null;
  sunrise: string | null;
  sunset: string | null;
};

export type WeatherHour = {
  time: string;
  temp: number | null;
  code: number;
  precipitation: number | null;
  precipitationProbability: number | null;
};

export type WeatherPayload = {
  ok: boolean;
  updated: string;
  timezone: string;
  current: WeatherCurrent | null;
  days: WeatherDay[];
  hours: WeatherHour[];
};

/** 缓存有效期（秒）——15 分钟足够贴合体感，又不会给上游造成压力 */
const CACHE_TTL_SECONDS = 900;
const CACHE_KEY = 'https://aramaruskywalk.com/__edge-cache/skywalk-weather/v1';
const REQUEST_TIMEOUT_MS = 4500;

const ROUND = (value: unknown, digits = 0): number | null => {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return null;
  const factor = 10 ** digits;
  return Math.round(n * factor) / factor;
};

/** 从 "2026-09-12T18:42" 这种本地时间字符串中取出 "18:42" */
const clock = (value: unknown): string | null => {
  if (typeof value !== 'string') return null;
  const t = value.indexOf('T');
  if (t === -1) return null;
  const hhmm = value.slice(t + 1, t + 6);
  return /^\d{2}:\d{2}$/.test(hhmm) ? hhmm : null;
};

const asArray = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const pick = (row: unknown, index: number): unknown =>
  Array.isArray(row) ? row[index] : undefined;

const intCode = (value: unknown): number => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(n) : -1;
};

const buildRequestUrl = (): string => {
  const params = new URLSearchParams({
    latitude: String(attraction.latitude),
    longitude: String(attraction.longitude),
    timezone: 'Asia/Seoul',
    forecast_days: '7',
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'rain',
      'showers',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code', 'precipitation', 'precipitation_probability'].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'wind_gusts_10m_max',
      'uv_index_max',
      'sunrise',
      'sunset',
    ].join(','),
    wind_speed_unit: 'kmh',
  });
  return `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
};

const EMPTY: WeatherPayload = {
  ok: false,
  updated: '',
  timezone: 'Asia/Seoul',
  current: null,
  days: [],
  hours: [],
};

function normalize(raw: any): WeatherPayload {
  const current = raw?.current;
  const daily = raw?.daily;
  const hourly = raw?.hourly;

  const dates = asArray(daily?.time);

  const days: WeatherDay[] = dates.map((date, i) => ({
    date: String(date),
    code: intCode(pick(daily?.weather_code, i)),
    tempMax: ROUND(pick(daily?.temperature_2m_max, i)),
    tempMin: ROUND(pick(daily?.temperature_2m_min, i)),
    precipitationSum: ROUND(pick(daily?.precipitation_sum, i), 1),
    precipitationProbability: ROUND(pick(daily?.precipitation_probability_max, i)),
    windMax: ROUND(pick(daily?.wind_speed_10m_max, i)),
    windGustMax: ROUND(pick(daily?.wind_gusts_10m_max, i)),
    uvMax: ROUND(pick(daily?.uv_index_max, i), 1),
    sunrise: clock(pick(daily?.sunrise, i)),
    sunset: clock(pick(daily?.sunset, i)),
  }));

  // 只保留当前时刻之后的 24 小时
  const hourTimes = asArray(hourly?.time);
  const nowIso = typeof current?.time === 'string' ? current.time.slice(0, 13) : '';
  let startIndex = hourTimes.findIndex((t) => String(t).slice(0, 13) >= nowIso);
  if (startIndex < 0) startIndex = 0;
  const hours: WeatherHour[] = hourTimes
    .slice(startIndex, startIndex + 24)
    .map((time, offset) => {
      const i = startIndex + offset;
      return {
        time: String(time),
        temp: ROUND(pick(hourly?.temperature_2m, i)),
        code: intCode(pick(hourly?.weather_code, i)),
        precipitation: ROUND(pick(hourly?.precipitation, i), 1),
        precipitationProbability: ROUND(pick(hourly?.precipitation_probability, i)),
      };
    });

  const currentNormalized: WeatherCurrent | null = current
    ? {
        time: typeof current.time === 'string' ? current.time : '',
        temp: ROUND(current.temperature_2m, 1),
        apparent: ROUND(current.apparent_temperature, 1),
        code: intCode(current.weather_code),
        humidity: ROUND(current.relative_humidity_2m),
        precipitation: ROUND(current.precipitation, 1),
        rain: ROUND(current.rain, 1),
        showers: ROUND(current.showers, 1),
        snowfall: ROUND(current.snowfall, 1),
        windSpeed: ROUND(current.wind_speed_10m, 1),
        windGust: ROUND(current.wind_gusts_10m, 1),
        windDirection: ROUND(current.wind_direction_10m),
        pressure: ROUND(current.pressure_msl, 1),
        cloudCover: ROUND(current.cloud_cover),
        visibility: null,
        isDay: current.is_day === 1 || current.is_day === true,
      }
    : null;

  return {
    ok: currentNormalized !== null && days.length > 0,
    updated: new Date().toISOString(),
    timezone: typeof raw?.timezone === 'string' ? raw.timezone : 'Asia/Seoul',
    current: currentNormalized,
    days,
    hours,
  };
}

/** 读取边缘缓存（Workers 运行时存在 caches.default；本地开发环境不存在） */
async function readCache(): Promise<WeatherPayload | null> {
  try {
    const store = (globalThis as any).caches?.default;
    if (!store) return null;
    const hit = await store.match(CACHE_KEY);
    if (!hit) return null;
    return (await hit.json()) as WeatherPayload;
  } catch {
    return null;
  }
}

async function writeCache(payload: WeatherPayload): Promise<void> {
  try {
    const store = (globalThis as any).caches?.default;
    if (!store) return;
    await store.put(
      CACHE_KEY,
      new Response(JSON.stringify(payload), {
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': `public, max-age=${CACHE_TTL_SECONDS}`,
        },
      }),
    );
  } catch {
    /* 缓存写入失败不影响主流程 */
  }
}

/** 单次调用内的记忆化，避免同一次渲染重复请求 */
let inflight: Promise<WeatherPayload> | null = null;

export async function getWeather(): Promise<WeatherPayload> {
  if (inflight) return inflight;

  inflight = (async () => {
    const cached = await readCache();
    if (cached?.ok) return cached;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      const response = await fetch(buildRequestUrl(), {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
        // Cloudflare 运行时：顺带把子请求也交给边缘缓存
        ...({ cf: { cacheTtl: CACHE_TTL_SECONDS, cacheEverything: true } } as any),
      });
      clearTimeout(timer);

      if (!response.ok) return cached ?? EMPTY;

      const payload = normalize(await response.json());
      if (!payload.ok) return cached ?? EMPTY;

      await writeCache(payload);
      return payload;
    } catch {
      return cached ?? EMPTY;
    }
  })();

  try {
    return await inflight;
  } finally {
    // 同一请求周期结束后释放，让后续请求可以重新取数（边缘缓存仍生效）
    setTimeout(() => {
      inflight = null;
    }, 0);
  }
}

export const WEATHER_CACHE_TTL = CACHE_TTL_SECONDS;
