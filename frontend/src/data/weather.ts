import type {
  DayForecast,
  WeatherAdvisory,
  WeatherCondition,
  WeatherReport,
} from '../types';

export interface DistrictClimate {
  district: string;
  state: string;
  baseTemp: number;
  baseHumidity: number;
  baseRainChance: number;
}

export const DISTRICT_CLIMATE: DistrictClimate[] = [
  { district: 'Nashik', state: 'Maharashtra', baseTemp: 29, baseHumidity: 72, baseRainChance: 45 },
  { district: 'Pune', state: 'Maharashtra', baseTemp: 28, baseHumidity: 74, baseRainChance: 40 },
  { district: 'Nagpur', state: 'Maharashtra', baseTemp: 31, baseHumidity: 64, baseRainChance: 30 },
  { district: 'Ludhiana', state: 'Punjab', baseTemp: 33, baseHumidity: 70, baseRainChance: 35 },
  { district: 'Amritsar', state: 'Punjab', baseTemp: 33, baseHumidity: 68, baseRainChance: 30 },
  { district: 'Karnal', state: 'Haryana', baseTemp: 33, baseHumidity: 74, baseRainChance: 38 },
  { district: 'Hisar', state: 'Haryana', baseTemp: 34, baseHumidity: 62, baseRainChance: 25 },
  { district: 'Lucknow', state: 'Uttar Pradesh', baseTemp: 33, baseHumidity: 74, baseRainChance: 40 },
  { district: 'Meerut', state: 'Uttar Pradesh', baseTemp: 32, baseHumidity: 76, baseRainChance: 42 },
  { district: 'Varanasi', state: 'Uttar Pradesh', baseTemp: 33, baseHumidity: 75, baseRainChance: 38 },
  { district: 'Indore', state: 'Madhya Pradesh', baseTemp: 28, baseHumidity: 75, baseRainChance: 45 },
  { district: 'Bhopal', state: 'Madhya Pradesh', baseTemp: 28, baseHumidity: 80, baseRainChance: 50 },
  { district: 'Jabalpur', state: 'Madhya Pradesh', baseTemp: 29, baseHumidity: 78, baseRainChance: 48 },
  { district: 'Rajkot', state: 'Gujarat', baseTemp: 31, baseHumidity: 70, baseRainChance: 25 },
  { district: 'Ahmedabad', state: 'Gujarat', baseTemp: 32, baseHumidity: 68, baseRainChance: 20 },
  { district: 'Surat', state: 'Gujarat', baseTemp: 30, baseHumidity: 82, baseRainChance: 55 },
  { district: 'Bengaluru', state: 'Karnataka', baseTemp: 27, baseHumidity: 76, baseRainChance: 35 },
  { district: 'Mysuru', state: 'Karnataka', baseTemp: 27, baseHumidity: 78, baseRainChance: 40 },
  { district: 'Hubballi', state: 'Karnataka', baseTemp: 28, baseHumidity: 76, baseRainChance: 38 },
  { district: 'Jaipur', state: 'Rajasthan', baseTemp: 33, baseHumidity: 60, baseRainChance: 28 },
  { district: 'Kota', state: 'Rajasthan', baseTemp: 34, baseHumidity: 62, baseRainChance: 30 },
  { district: 'Sri Ganganagar', state: 'Rajasthan', baseTemp: 36, baseHumidity: 55, baseRainChance: 20 },
  { district: 'Patna', state: 'Bihar', baseTemp: 32, baseHumidity: 80, baseRainChance: 48 },
  { district: 'Muzaffarpur', state: 'Bihar', baseTemp: 32, baseHumidity: 82, baseRainChance: 52 },
  { district: 'Hyderabad', state: 'Telangana', baseTemp: 29, baseHumidity: 72, baseRainChance: 38 },
  { district: 'Warangal', state: 'Telangana', baseTemp: 30, baseHumidity: 74, baseRainChance: 40 },
  { district: 'Coimbatore', state: 'Tamil Nadu', baseTemp: 29, baseHumidity: 70, baseRainChance: 30 },
  { district: 'Madurai', state: 'Tamil Nadu', baseTemp: 32, baseHumidity: 66, baseRainChance: 25 },
  { district: 'Kolkata', state: 'West Bengal', baseTemp: 31, baseHumidity: 82, baseRainChance: 60 },
  { district: 'Bardhaman', state: 'West Bengal', baseTemp: 31, baseHumidity: 83, baseRainChance: 58 },
  { district: 'Dehradun', state: 'Uttarakhand', baseTemp: 29, baseHumidity: 80, baseRainChance: 55 },
  { district: 'Shimla', state: 'Himachal Pradesh', baseTemp: 22, baseHumidity: 85, baseRainChance: 60 },
  { district: 'Guwahati', state: 'Assam', baseTemp: 32, baseHumidity: 84, baseRainChance: 60 },
  { district: 'Bhubaneswar', state: 'Odisha', baseTemp: 31, baseHumidity: 82, baseRainChance: 55 },
  { district: 'Raipur', state: 'Chhattisgarh', baseTemp: 30, baseHumidity: 78, baseRainChance: 48 },
  { district: 'Guntur', state: 'Andhra Pradesh', baseTemp: 32, baseHumidity: 72, baseRainChance: 30 },
  { district: 'Vijayawada', state: 'Andhra Pradesh', baseTemp: 32, baseHumidity: 74, baseRainChance: 32 },
  { district: 'Kochi', state: 'Kerala', baseTemp: 29, baseHumidity: 82, baseRainChance: 50 },
  { district: 'New Delhi', state: 'Delhi', baseTemp: 33, baseHumidity: 68, baseRainChance: 32 },
];

const WET_CONDITIONS: WeatherCondition[] = ['rain', 'heavy-rain', 'storm'];
const MID_CONDITIONS: WeatherCondition[] = ['partly-cloudy', 'cloudy', 'rain'];
const DRY_CONDITIONS: WeatherCondition[] = ['sunny', 'sunny', 'partly-cloudy'];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

function pickCondition(rng: () => number, baseRain: number): WeatherCondition {
  const r = rng() * 100;
  if (r < baseRain * 0.55) return pick(rng, WET_CONDITIONS);
  if (r < baseRain * 1.4) return pick(rng, MID_CONDITIONS);
  return pick(rng, DRY_CONDITIONS);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function buildForecast(rng: () => number, climate: DistrictClimate): DayForecast[] {
  const start = Date.UTC(2026, 7, 24);
  const forecast: DayForecast[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start + i * 86400000);
    const tempMax = Math.round(climate.baseTemp + (rng() - 0.5) * 7);
    forecast.push({
      day: WEEKDAYS[d.getUTCDay()]!,
      date: d.toISOString().slice(0, 10),
      tempMax,
      tempMin: Math.round(tempMax - (6 + rng() * 4)),
      condition: pickCondition(rng, climate.baseRainChance),
      rainChance: Math.round(
        clamp(climate.baseRainChance + (rng() - 0.5) * 34, 5, 95),
      ),
    });
  }
  return forecast;
}

function buildAdvisories(
  condition: WeatherCondition,
  rainChance: number,
  humidity: number,
  temp: number,
): WeatherAdvisory[] {
  const list: WeatherAdvisory[] = [];
  if (condition === 'rain' || condition === 'heavy-rain' || condition === 'storm') {
    list.push({
      severity: condition === 'storm' ? 'critical' : 'warning',
      message:
        'Hold pesticide and foliar fertiliser sprays — rain will wash them off. Resume at least 24 hours after showers stop.',
    });
    list.push({
      severity: 'warning',
      message:
        'Clear field drains so standing water does not suffocate roots, especially in vegetable and pulse plots.',
    });
    if (condition === 'storm') {
      list.push({
        severity: 'critical',
        message:
          'Strong winds expected — stake tall crops like banana, sugarcane and staked tomato; move implements and fodder under shelter.',
      });
    } else {
      list.push({
        severity: 'info',
        message:
          'Move harvested produce to covered storage — rain probability stands at ' +
          rainChance +
          '% over the next few days.',
      });
    }
  } else if (condition === 'cloudy') {
    list.push({
      severity: 'warning',
      message:
        'Humid overcast spell raises fungal pressure — scout for early blight and leaf spots; a preventive fungicide spray is advisable.',
    });
    list.push({
      severity: 'info',
      message:
        'Weak sunlight slows grain drying — delay harvesting until grain moisture drops below 14% to avoid spoilage in storage.',
    });
  } else {
    list.push({
      severity: 'info',
      message:
        'Bright and warm (' +
        temp +
        '°C) — irrigate in early morning or evening to reduce evaporation losses.',
    });
    if (temp >= 33) {
      list.push({
        severity: 'warning',
        message:
          'Heat stress likely for dairy animals and poultry — ensure shade, ventilation and extra drinking water.',
      });
    } else {
      list.push({
        severity: 'info',
        message: 'Good weather window for spraying, weeding and field preparation.',
      });
    }
  }
  if (humidity > 80) {
    list.push({
      severity: 'info',
      message:
        'Very humid air (' + humidity + '%) — turn stored grain regularly and check for mould or insect activity.',
    });
  }
  list.push({
    severity: 'info',
    message:
      'Check mandi rates before booking transport — several commodities have moved sharply this week.',
  });
  return list;
}

export function generateWeatherReport(districtName: string): WeatherReport {
  const climate =
    DISTRICT_CLIMATE.find((d) => d.district === districtName) ?? DISTRICT_CLIMATE[0]!;
  const rng = mulberry32(hashString(climate.district + '|2026-08-24'));

  const temperature = Math.round(climate.baseTemp + (rng() - 0.5) * 6);
  const humidity = Math.round(clamp(climate.baseHumidity + (rng() - 0.5) * 16, 25, 96));
  const rainChance = Math.round(clamp(climate.baseRainChance + (rng() - 0.5) * 30, 5, 95));
  const condition = pickCondition(rng, climate.baseRainChance);
  const windSpeed = Math.round(6 + rng() * 14);

  const sunriseMin = String(Math.floor(rng() * 45)).padStart(2, '0');
  const sunsetHour = 6 + Math.floor(rng() * 2);
  const sunsetMin = String(Math.floor(rng() * 60)).padStart(2, '0');

  const current = {
    temperature,
    feelsLike: temperature + (humidity > 75 ? 3 : 1),
    humidity,
    windSpeed,
    rainChance,
    condition,
    sunrise: `06:${sunriseMin} AM`,
    sunset: `${sunsetHour}:${sunsetMin} PM`,
  };

  return {
    district: climate.district,
    state: climate.state,
    current,
    forecast: buildForecast(rng, climate),
    advisories: buildAdvisories(condition, rainChance, humidity, temperature),
  };
}
