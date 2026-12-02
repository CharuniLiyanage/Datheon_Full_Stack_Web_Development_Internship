import {
  Clock,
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
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useRef } from "react";
import { motion } from "framer-motion";

import {
  getWeatherInfo,
  getWeatherIcon,
  formatTemperature,
  formatTime,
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

export default function HourlyForecast({
  weather,
  unit = "C",
}) {
  const scrollRef = useRef(null);

  if (
    !weather?.hourly?.time?.length ||
    !weather?.current?.time
  ) {
    return null;
  }

  const hourly = weather.hourly;

  // Find the current hour in the city's local time
  const currentHour =
    weather.current.time.slice(0, 13) + ":00";

  const startIndex = hourly.time.findIndex(
    (time) => time >= currentHour
  );

  if (startIndex === -1) {
    return null;
  }

  // Current hour and the following 23 hours
  const forecastHours = hourly.time
    .slice(startIndex, startIndex + 24)
    .map((time, index) => {
      const hourIndex = startIndex + index;

      return {
        time,
        temperature:
          hourly.temperature_2m[hourIndex],
        code:
          hourly.weather_code[hourIndex],
        isDay:
          hourly.is_day[hourIndex],
        rain:
          hourly.precipitation_probability?.[
            hourIndex
          ],
      };
    });

  function scrollForecast(direction) {
    scrollRef.current?.scrollBy({
      left: direction * 350,
      behavior: "smooth",
    });
  }

  return (
    <section className="min-w-0 rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">

      {/* Section Header */}
      <div className="mb-6 flex items-center justify-between gap-3">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">
            <Clock size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Hourly Forecast
            </h2>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              Weather for the next 24 hours.
            </p>
          </div>
        </div>

        {/* Scroll Controls */}
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollForecast(-1)}
            aria-label="Scroll forecast left"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-400"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scrollForecast(1)}
            aria-label="Scroll forecast right"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-400"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Hourly Weather Cards */}
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="24-hour weather forecast"
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {forecastHours.map((hour, index) => {
          const iconName = getWeatherIcon(
            hour.code,
            hour.isDay
          );

          const WeatherIcon =
            WEATHER_ICONS[iconName] || Cloud;

          const weatherInfo = getWeatherInfo(
            hour.code
          );

          return (
            <motion.article
              key={hour.time}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: Math.min(index * 0.04, 0.4),
              }}
              title={weatherInfo.label}
              className={`flex w-27 shrink-0 snap-start flex-col items-center gap-4 rounded-2xl border px-3 py-5 sm:w-30 ${
                index === 0
                  ? "border-sky-500 bg-linear-to-b from-sky-400 to-blue-600 text-white shadow-lg shadow-sky-500/15"
                  : "border-slate-100 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800/60 dark:text-white"
              }`}
            >

              {/* Time */}
              <p
                className={`text-xs font-semibold ${
                  index === 0
                    ? "text-white"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {index === 0
                  ? "Now"
                  : formatTime(hour.time)}
              </p>

              {/* Weather Icon */}
              <WeatherIcon
                size={34}
                strokeWidth={1.6}
                aria-hidden="true"
                className={
                  index === 0
                    ? "text-white"
                    : iconName === "sun"
                    ? "text-amber-500"
                    : iconName === "moon"
                    ? "text-indigo-400"
                    : "text-sky-500"
                }
              />

              <span className="sr-only">
                {weatherInfo.label}
              </span>

              {/* Temperature */}
              <p className="text-2xl font-bold">
                {formatTemperature(
                  hour.temperature,
                  unit
                )}
              </p>

              {/* Rain Probability */}
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  index === 0
                    ? "text-sky-100"
                    : "text-sky-500"
                }`}
              >
                <Droplets
                  size={14}
                  aria-hidden="true"
                />

                <span className="sr-only">
                  Rain probability:
                </span>

                {formatValue(hour.rain, "%")}
              </div>

            </motion.article>
          );
        })}
      </div>

      {/* Footer */}
      <p className="mt-2 text-xs text-slate-400">
        Scroll horizontally to explore the full
        24-hour forecast. All times are local to
        the selected city.
      </p>

    </section>
  );
}