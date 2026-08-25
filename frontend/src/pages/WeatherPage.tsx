import { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Cloud,
  CloudLightning,
  CloudRain,
  CloudRainWind,
  CloudSun,
  Droplets,
  Info,
  Leaf,
  MapPin,
  Sun,
  Sunrise,
  Umbrella,
  Wind,
} from 'lucide-react';
import type { WeatherCondition, WeatherReport } from '../types';
import { DISTRICT_CLIMATE } from '../data/weather';
import { getWeatherReport } from '../services/weatherService';
import Card from '../components/ui/Card';
import Select from '../components/ui/Select';
import Spinner from '../components/ui/Spinner';

const CONDITION_ICONS: Record<WeatherCondition, React.ReactNode> = {
  sunny: <Sun size={22} className="text-harvest-500" />,
  'partly-cloudy': <CloudSun size={22} className="text-harvest-500" />,
  cloudy: <Cloud size={22} className="text-stone-400" />,
  rain: <CloudRain size={22} className="text-sky-600" />,
  'heavy-rain': <CloudRainWind size={22} className="text-sky-700" />,
  storm: <CloudLightning size={22} className="text-violet-600" />,
};

const CONDITION_LABELS: Record<WeatherCondition, string> = {
  sunny: 'Sunny',
  'partly-cloudy': 'Partly cloudy',
  cloudy: 'Overcast',
  rain: 'Rain likely',
  'heavy-rain': 'Heavy rain',
  storm: 'Thunderstorm',
};

const STATE_GROUPS = Array.from(
  DISTRICT_CLIMATE.reduce((map, d) => {
    const list = map.get(d.state) ?? [];
    list.push(d.district);
    map.set(d.state, list);
    return map;
  }, new Map<string, string[]>()),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([state, districts]) => ({ state, districts }));

export default function WeatherPage() {
  const [district, setDistrict] = useState('Nashik');
  const [report, setReport] = useState<WeatherReport | null>(null);

  useEffect(() => {
    let active = true;
    setReport(null);
    getWeatherReport(district).then((r) => {
      if (active) setReport(r);
    });
    return () => {
      active = false;
    };
  }, [district]);

  const groupedOptions = useMemo(() => STATE_GROUPS, []);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Farm Weather
          </h1>
          <p className="mt-2 max-w-xl text-stone-600">
            Seven-day hyperlocal forecast with advisories for irrigation, spraying and harvest
            planning.
          </p>
        </div>
        <div className="w-full max-w-xs">
          <Select
            label="Choose your district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          >
            {groupedOptions.map((group) => (
              <optgroup key={group.state} label={group.state}>
                {group.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </optgroup>
            ))}
          </Select>
        </div>
      </div>

      {!report ? (
        <div className="flex min-h-[45vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-5 lg:grid-cols-5">
            <Card className="relative overflow-hidden p-6 lg:col-span-2">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-100/60 blur-2xl"
              />
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500">
                <MapPin size={14} /> {report.district}, {report.state}
              </p>
              <div className="mt-4 flex items-center gap-4">
                {CONDITION_ICONS[report.current.condition]}
                <span className="font-display text-6xl font-bold text-stone-900">
                  {report.current.temperature}
                  °C
                </span>
              </div>
              <p className="mt-2 text-lg font-semibold text-stone-800">
                {CONDITION_LABELS[report.current.condition]}
              </p>
              <p className="text-sm text-stone-500">
                Feels like {report.current.feelsLike}°C · Sunrise {report.current.sunrise} · Sunset{' '}
                {report.current.sunset}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-stone-50 p-3">
                  <dt className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Droplets size={13} /> Humidity
                  </dt>
                  <dd className="mt-0.5 font-display text-lg font-bold text-stone-900">
                    {report.current.humidity}%
                  </dd>
                </div>
                <div className="rounded-xl bg-stone-50 p-3">
                  <dt className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Wind size={13} /> Wind
                  </dt>
                  <dd className="mt-0.5 font-display text-lg font-bold text-stone-900">
                    {report.current.windSpeed} km/h
                  </dd>
                </div>
                <div className="rounded-xl bg-stone-50 p-3">
                  <dt className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Umbrella size={13} /> Rain chance
                  </dt>
                  <dd className="mt-0.5 font-display text-lg font-bold text-stone-900">
                    {report.current.rainChance}%
                  </dd>
                </div>
                <div className="rounded-xl bg-stone-50 p-3">
                  <dt className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Sunrise size={13} /> Daylight
                  </dt>
                  <dd className="mt-0.5 font-display text-lg font-bold text-stone-900">12.6 hrs</dd>
                </div>
              </dl>
            </Card>

            <Card className="p-6 lg:col-span-3">
              <h2 className="font-display text-lg font-semibold text-stone-900">7-day forecast</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
                {report.forecast.map((day, i) => (
                  <div
                    key={day.date}
                    className="rounded-xl border border-stone-200 px-3 py-3.5 text-center transition-colors hover:border-brand-300"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                      {i === 0 ? 'Today' : day.day}
                    </p>
                    <div className="mt-2 flex justify-center">{CONDITION_ICONS[day.condition]}</div>
                    <p className="mt-2 text-sm font-bold text-stone-900">{day.tempMax}°</p>
                    <p className="text-xs text-stone-400">{day.tempMin}°</p>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-sky-700">
                      <Droplets size={11} />
                      {day.rainChance}%
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-7 flex items-center gap-2 font-display text-lg font-semibold text-stone-900">
                <Leaf size={18} className="text-brand-700" /> Farm advisories
              </h2>
              <ul className="mt-3 space-y-2.5">
                {report.advisories.map((advisory) => {
                  const styles =
                    advisory.severity === 'critical'
                      ? 'border-l-red-500 bg-red-50/60'
                      : advisory.severity === 'warning'
                        ? 'border-l-harvest-500 bg-harvest-50/70'
                        : 'border-l-sky-500 bg-sky-50/60';
                  const icon =
                    advisory.severity === 'critical' ? (
                      <AlertOctagon size={16} className="mt-0.5 shrink-0 text-red-500" />
                    ) : advisory.severity === 'warning' ? (
                      <AlertTriangle size={16} className="mt-0.5 shrink-0 text-harvest-600" />
                    ) : (
                      <Info size={16} className="mt-0.5 shrink-0 text-sky-600" />
                    );
                  return (
                    <li key={advisory.message} className={`rounded-r-lg border-l-4 px-4 py-3 ${styles}`}>
                      <div className="flex items-start gap-2.5">
                        {icon}
                        <p className="text-sm leading-relaxed text-stone-700">{advisory.message}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>

          <p className="mt-6 text-xs text-stone-400">
            Demo dataset for illustration — in production this page streams IMD / Open-Meteo data
            with push alerts on WhatsApp and SMS.
          </p>
        </>
      )}
    </div>
  );
}
