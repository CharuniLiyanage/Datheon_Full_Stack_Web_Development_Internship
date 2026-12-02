import {
  CalendarDays,
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Droplets,
} from "lucide-react";

import { motion } from "framer-motion";

import {
  getWeatherInfo,
  getWeatherIcon,
  formatTemperature,
  formatDate,
  formatValue,
} from "../../utils/weatherUtils";

const WEATHER_ICONS = {
  sun: Sun,
  moon: Moon,
  cloud: Cloud,
  "cloud-sun": CloudSun,
  "cloud-moon": CloudMoon,
  "cloud-rain": CloudRain,
  "cloud-drizzle": CloudDrizzle,
  "cloud-snow": CloudSnow,
  "cloud-lightning": CloudLightning,
  "cloud-fog": CloudFog,
};

export default function Forecast({
  weather,
  unit = "C",
}) {
  if (!weather?.daily?.time?.length) {
    return null;
  }

  const daily = weather.daily;

  // Next five days, excluding today
  const forecastDays = daily.time
    .slice(1, 6)
    .map((date, index) => {
      const dayIndex = index + 1;

      return {
        date,
        code: daily.weather_code[dayIndex],
        high: daily.temperature_2m_max[dayIndex],
        low: daily.temperature_2m_min[dayIndex],
        rain:
          daily.precipitation_probability_max?.[
            dayIndex
          ],
      };
    });

  const temperatures = forecastDays
    .flatMap((day) => [day.low, day.high])
    .filter(Number.isFinite);

  const minimum = temperatures.length
    ? Math.min(...temperatures)
    : 0;

  const maximum = temperatures.length
    ? Math.max(...temperatures)
    : 1;

  const range = Math.max(maximum - minimum, 1);

  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">

      {/* Section Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">
          <CalendarDays size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            5-Day Forecast
          </h2>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Plan ahead with upcoming weather.
          </p>
        </div>
      </div>

      {/* Forecast Days */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800">

        {forecastDays.map((day, index) => {
          const weatherInfo = getWeatherInfo(
            day.code
          );

          const iconName = getWeatherIcon(
            day.code,
            1
          );

          const WeatherIcon =
            WEATHER_ICONS[iconName] || Cloud;

          const hasTemperatures =
            Number.isFinite(day.low) &&
            Number.isFinite(day.high);

          const left = hasTemperatures
            ? ((day.low - minimum) / range) * 100
            : 0;

          const width = hasTemperatures
            ? ((day.high - day.low) / range) * 100
            : 0;

          return (
            <motion.article
              key={day.date}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              className="grid grid-cols-2 items-center gap-4 py-5 first:pt-2 last:pb-2 md:grid-cols-[1fr_1.3fr_0.6fr_1.5fr]"
            >

              {/* Day and Date */}
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-white">
                  {index === 0
                    ? "Tomorrow"
                    : formatDate(day.date, {
                        weekday: "long",
                        month: undefined,
                        day: undefined,
                      })}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  {formatDate(day.date, {
                    weekday: undefined,
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>

              {/* Weather Condition */}
              <div className="flex items-center gap-3">
                <WeatherIcon
                  size={32}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={`shrink-0 ${
                    iconName === "sun"
                      ? "text-amber-500"
                      : iconName === "cloud-sun"
                      ? "text-yellow-500"
                      : "text-sky-500"
                  }`}
                />

                <span className="text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
                  {weatherInfo.label}
                </span>
              </div>

              {/* Rain Probability */}
              <div className="flex items-center gap-1.5 text-sm font-medium text-sky-500">
                <Droplets
                  size={17}
                  aria-hidden="true"
                />

                <span>
                  {formatValue(day.rain, "%")}
                </span>
              </div>

              {/* Temperature Range */}
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">

                <span className="w-10 shrink-0 text-right text-sm font-medium text-slate-400">
                  {formatTemperature(
                    day.low,
                    unit
                  )}
                </span>

                <div
                  aria-hidden="true"
                  className="relative h-2 min-w-6 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                >
                  {hasTemperatures && (
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(
                          Math.max(width, 2),
                          100 - left
                        )}%`,
                      }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.1,
                      }}
                      style={{
                        left: `${left}%`,
                      }}
                      className="absolute h-full rounded-full bg-linear-to-r from-sky-400 via-emerald-400 to-amber-400"
                    />
                  )}
                </div>

                <span className="w-10 shrink-0 text-sm font-bold text-slate-800 dark:text-white">
                  {formatTemperature(
                    day.high,
                    unit
                  )}
                </span>
              </div>

            </motion.article>
          );
        })}

      </div>

      {/* Forecast Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-400 dark:border-slate-800">

        <span>
          Temperatures displayed in °{unit}
        </span>

        <div className="flex items-center gap-2">
          <span>Cooler</span>

          <div className="h-2 w-16 rounded-full bg-linear-to-r from-sky-400 via-emerald-400 to-amber-400" />

          <span>Warmer</span>
        </div>
      </div>

    </section>
  );
}