import type { WeatherReport } from '../types';
import { DISTRICT_CLIMATE, generateWeatherReport } from '../data/weather';
import { delay } from './storage';

export async function getWeatherReport(district: string): Promise<WeatherReport> {
  await delay(350);
  return generateWeatherReport(district);
}

export function listDistrictOptions(): { district: string; state: string }[] {
  return DISTRICT_CLIMATE.map((d) => ({ district: d.district, state: d.state }));
}
