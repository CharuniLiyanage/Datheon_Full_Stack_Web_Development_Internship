import {
  ArrowLeftRight,
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Cloud,
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  CloudFog,
  MapPin,
  X,
  Plus,
  Info,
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

// Individual Comparison City
function ComparisonCity({
  city,
  unit,
  onRemove,
}) {
  if (!city) {
    return (
      <div className="flex min-h-55 flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-700 dark:bg-slate-800/50">

        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">
          <Plus size={26} />
        </div>

        <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200">
          Select a City
        </h4>

        <p className="mt-2 max-w-40 text-xs leading-relaxed text-slate-400">
          Choose a city from the weather cards to compare.
        </p>

      </div>
    );
  }

  const current = city.weather?.current;

  const iconName = current
    ? getWeatherIcon(
        current.weather_code,
        current.is_day
      )
    : "cloud";

  const WeatherIcon =
    WEATHER_ICONS[iconName] || Cloud;

  const background = current
    ? getWeatherBackground(
        current.weather_code,
        current.is_day
      )
    : "bg-linear-to-br from-slate-500 to-slate-700";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative isolate min-w-0 overflow-hidden rounded-[24px] p-4 text-white sm:p-6 ${background}`}
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10"
      />

      <div className="relative flex items-start justify-between gap-2">

        <div className="min-w-0">

          <span className="text-2xl">
            {city.flag || "🌍"}
          </span>

          <h4 className="mt-3 wrap-break-word text-lg font-extrabold sm:text-2xl">
            {city.name}
          </h4>

          <p className="mt-1 flex items-center gap-1 text-xs text-white/80">

            <MapPin
              size={13}
              className="shrink-0"
            />

            {city.country}

          </p>

        </div>

        <button
          type="button"
          onClick={() => onRemove(city)}
          aria-label={`Remove ${city.name} from comparison`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 transition hover:bg-white/30"
        >
          <X size={17} />
        </button>

      </div>

      {current ? (
        <>

          <div className="relative mt-6 flex flex-wrap items-center justify-between gap-2">

            <span className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {formatTemperature(
                current.temperature_2m,
                unit
              )}
              <span className="text-lg">
                {unit}
              </span>
            </span>

            <WeatherIcon
              size={48}
              strokeWidth={1.5}
            />

          </div>

          <p className="relative mt-3 text-sm text-white/90">
            {
              getWeatherInfo(
                current.weather_code
              ).label
            }
          </p>

        </>
      ) : (
        <p className="relative mt-8 text-sm text-white/80">
          Weather unavailable
        </p>
      )}

    </motion.div>
  );
}

// Comparison Metric Row
function MetricRow({
  label,
  icon: Icon,
  firstValue,
  secondValue,
  color,
}) {
  return (
    <div className="grid grid-cols-3 items-center gap-2 border-b border-slate-100 py-4 last:border-b-0 dark:border-slate-800">

      <div className="text-center text-sm font-bold text-slate-800 dark:text-white sm:text-base">
        {firstValue}
      </div>

      <div className="flex flex-col items-center justify-center gap-1 text-center">

        <Icon
          size={19}
          className={color}
          strokeWidth={1.8}
        />

        <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
          {label}
        </span>

      </div>

      <div className="text-center text-sm font-bold text-slate-800 dark:text-white sm:text-base">
        {secondValue}
      </div>

    </div>
  );
}

export default function CityComparison({
  cities = [],
  onRemove,
  onClear,
}) {
  const { unit } = useWeatherContext();

  const firstCity = cities[0];

  const secondCity = cities[1];

  const first = firstCity?.weather?.current;

  const second = secondCity?.weather?.current;

  const canCompare = Boolean(first && second);

  function displayTemperature(value) {
    return Number.isFinite(value)
      ? `${formatTemperature(value, unit)}${unit}`
      : "--";
  }

  const metrics = [
    {
      label: "Temperature",
      icon: Thermometer,
      firstValue: displayTemperature(
        first?.temperature_2m
      ),
      secondValue: displayTemperature(
        second?.temperature_2m
      ),
      color: "text-orange-500",
    },
    {
      label: "Feels Like",
      icon: Thermometer,
      firstValue: displayTemperature(
        first?.apparent_temperature
      ),
      secondValue: displayTemperature(
        second?.apparent_temperature
      ),
      color: "text-rose-500",
    },
    {
      label: "Humidity",
      icon: Droplets,
      firstValue: formatValue(
        first?.relative_humidity_2m,
        "%"
      ),
      secondValue: formatValue(
        second?.relative_humidity_2m,
        "%"
      ),
      color: "text-sky-500",
    },
    {
      label: "Wind Speed",
      icon: Wind,
      firstValue: formatValue(
        first?.wind_speed_10m,
        "km/h"
      ),
      secondValue: formatValue(
        second?.wind_speed_10m,
        "km/h"
      ),
      color: "text-emerald-500",
    },
    {
      label: "Pressure",
      icon: Gauge,
      firstValue: formatValue(
        first?.pressure_msl,
        "hPa"
      ),
      secondValue: formatValue(
        second?.pressure_msl,
        "hPa"
      ),
      color: "text-violet-500",
    },
    {
      label: "Cloud Cover",
      icon: Cloud,
      firstValue: formatValue(
        first?.cloud_cover,
        "%"
      ),
      secondValue: formatValue(
        second?.cloud_cover,
        "%"
      ),
      color: "text-slate-500",
    },
  ];

  // Calculate temperature difference
  const hasTemperatures =
    Number.isFinite(first?.temperature_2m) &&
    Number.isFinite(second?.temperature_2m);

  const temperatureDifference = hasTemperatures
    ? Math.abs(
        first.temperature_2m -
        second.temperature_2m
      )
    : null;

  // Temperature differences do not require +32
  const convertedDifference =
    temperatureDifference === null
      ? null
      : unit === "F"
        ? temperatureDifference * 9 / 5
        : temperatureDifference;

  const warmerCity = hasTemperatures
    ? first.temperature_2m >
      second.temperature_2m
      ? firstCity
      : secondCity
    : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >

      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">

            <ArrowLeftRight
              size={24}
              strokeWidth={1.8}
            />

          </div>

          <div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Compare Weather
            </h3>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              Compare current conditions between two cities
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <span className="rounded-lg bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-500">
            {cities.length}/2 Cities
          </span>

          {cities.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-semibold text-slate-400 transition hover:text-rose-500"
            >
              Clear all
            </button>
          )}

        </div>

      </div>

      {/* Selected Cities */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5">

        <ComparisonCity
          city={firstCity}
          unit={unit}
          onRemove={onRemove}
        />

        <ComparisonCity
          city={secondCity}
          unit={unit}
          onRemove={onRemove}
        />

      </div>

      {/* Weather Comparison Metrics */}
      {canCompare && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 px-3 dark:border-slate-800 dark:bg-slate-950/50 sm:px-5"
        >

          {metrics.map((metric) => (
            <MetricRow
              key={metric.label}
              {...metric}
            />
          ))}

        </motion.div>
      )}

      {/* Comparison Insight */}
      {hasTemperatures && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-500/20 dark:bg-sky-500/10">

          <Info
            size={21}
            className="mt-0.5 shrink-0 text-sky-500"
          />

          <div>

            <h4 className="text-sm font-bold text-sky-700 dark:text-sky-400">
              Weather Insight
            </h4>

            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">

              {temperatureDifference === 0
                ? "Both cities currently have the same temperature."
                : `${warmerCity.name} is currently ${convertedDifference.toFixed(1)}°${unit} warmer than ${
                    warmerCity === firstCity
                      ? secondCity.name
                      : firstCity.name
                  }.`}

            </p>

          </div>

        </div>
      )}

      {!canCompare && (
        <p className="mt-5 text-center text-xs leading-relaxed text-slate-400">
          Select two cities with available weather
          information to view a detailed comparison.
        </p>
      )}

    </motion.section>
  );
}