import {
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
  Heart,
  MapPin,
  Droplets,
  Wind,
  ArrowUp,
  ArrowDown,
  ArrowUpRight,
  ArrowLeftRight,
  CloudOff,
} from "lucide-react";

import { motion } from "framer-motion";

import useWeatherContext from "../../hooks/useWeatherContext";

import {
  getWeatherInfo,
  getWeatherIcon,
  getWeatherBackground,
  formatTemperature,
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

export default function CityWeatherCard({
  city,
  onViewDetails,
  onCompare,
  isCompared = false,
  index = 0,
}) {
  const {
    unit,
    isFavorite,
    toggleFavorite,
  } = useWeatherContext();

  const weather = city.weather;

  const current = weather?.current;

  const daily = weather?.daily;

  const favorite = isFavorite(city);

  const hasWeather = Boolean(current);

  const weatherInfo = hasWeather
    ? getWeatherInfo(current.weather_code)
    : { label: "Weather unavailable" };

  const iconName = hasWeather
    ? getWeatherIcon(
        current.weather_code,
        current.is_day
      )
    : "cloud";

  const WeatherIcon =
    WEATHER_ICONS[iconName] || Cloud;

  const background = hasWeather
    ? getWeatherBackground(
        current.weather_code,
        current.is_day
      )
    : "bg-linear-to-br from-slate-500 to-slate-700";

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.3),
      }}
      whileHover={{
        y: -4,
      }}
      className={`relative isolate flex min-w-0 flex-col overflow-hidden rounded-[28px] p-5 text-white shadow-lg transition-shadow hover:shadow-xl sm:p-6 ${background}`}
    >

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-white/5"
      />

      {/* Card Header */}
      <div className="relative mb-5 flex items-center justify-between gap-3">

        <div className="flex items-center gap-2">

          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-xl backdrop-blur-md">
            {city.flag || (
              <MapPin size={20} />
            )}
          </span>

          {city.continent && (
            <span className="rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-semibold backdrop-blur-md">
              {city.continent}
            </span>
          )}

        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => toggleFavorite(city)}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? `Remove ${city.name} from favorites`
              : `Add ${city.name} to favorites`
          }
          title={
            favorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 backdrop-blur-md transition ${
            favorite
              ? "bg-rose-500 text-white"
              : "bg-white/10 hover:bg-white/25"
          }`}
        >
          <Heart
            size={19}
            className={
              favorite ? "fill-current" : ""
            }
          />
        </button>

      </div>

      {/* City Information */}
      <div className="relative">

        <h3 className="wrap-break-word text-2xl font-extrabold tracking-tight">
          {city.name}
        </h3>

        <div className="mt-1 flex items-center gap-1.5 text-xs text-white/80">

          <MapPin
            size={13}
            className="shrink-0"
          />

          {city.country}

        </div>

      </div>

      {/* Weather Information */}
      {hasWeather ? (
        <>

          <div className="relative my-6 flex items-center justify-between gap-2">

            <div className="min-w-0">

              <div className="flex items-start">

                <span className="text-5xl font-extrabold tracking-tighter sm:text-6xl">
                  {formatTemperature(
                    current.temperature_2m,
                    unit
                  )}
                </span>

                <span className="mt-1 text-lg font-semibold text-white/70">
                  {unit}
                </span>

              </div>

              <p className="mt-2 text-sm font-medium text-white/90">
                {weatherInfo.label}
              </p>

            </div>

            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="shrink-0"
            >

              <WeatherIcon
                size={64}
                strokeWidth={1.5}
                className="drop-shadow-lg"
              />

            </motion.div>

          </div>

          {/* High and Low Temperature */}
          <div className="relative mb-4 grid grid-cols-2 gap-2">

            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">

              <ArrowUp
                size={17}
                className="shrink-0"
              />

              <div>
                <p className="text-[10px] text-white/70">
                  High
                </p>

                <p className="text-sm font-bold">
                  {formatTemperature(
                    daily?.temperature_2m_max?.[0],
                    unit
                  )}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">

              <ArrowDown
                size={17}
                className="shrink-0"
              />

              <div>
                <p className="text-[10px] text-white/70">
                  Low
                </p>

                <p className="text-sm font-bold">
                  {formatTemperature(
                    daily?.temperature_2m_min?.[0],
                    unit
                  )}
                </p>
              </div>

            </div>

          </div>

          {/* Humidity and Wind */}
          <div className="relative mb-5 grid grid-cols-2 gap-2 border-t border-white/20 pt-4">

            <div className="flex items-center gap-2">

              <Droplets
                size={19}
                className="shrink-0 text-white/80"
              />

              <div>

                <p className="text-[10px] text-white/70">
                  Humidity
                </p>

                <p className="text-xs font-semibold">
                  {formatValue(
                    current.relative_humidity_2m,
                    "%"
                  )}
                </p>

              </div>

            </div>

            <div className="flex items-center gap-2">

              <Wind
                size={19}
                className="shrink-0 text-white/80"
              />

              <div>

                <p className="text-[10px] text-white/70">
                  Wind Speed
                </p>

                <p className="text-xs font-semibold">
                  {formatValue(
                    current.wind_speed_10m,
                    "km/h"
                  )}
                </p>

              </div>

            </div>

          </div>

        </>
      ) : (
        <div className="relative flex min-h-60 flex-col items-center justify-center gap-3 text-center">

          <CloudOff
            size={48}
            strokeWidth={1.5}
          />

          <p className="text-sm font-semibold">
            Weather unavailable
          </p>

          <p className="text-xs text-white/70">
            Try refreshing the weather information.
          </p>

        </div>
      )}

      {/* Card Actions */}
      <div className="relative mt-auto flex flex-col gap-2">

        {onViewDetails && (
          <button
            type="button"
            onClick={() => onViewDetails(city)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
          >

            View Forecast

            <ArrowUpRight size={17} />

          </button>
        )}

        {onCompare && (
          <button
            type="button"
            onClick={() => onCompare(city)}
            aria-pressed={isCompared}
            className={`flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-xs font-semibold backdrop-blur-md transition ${
              isCompared
                ? "bg-white/30"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >

            <ArrowLeftRight size={16} />

            {isCompared
              ? "Selected for Comparison"
              : "Compare City"}

          </button>
        )}

      </div>

    </motion.article>
  );
}