import {
  CalendarDays,
  MapPin,
  Heart,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  CloudRain,
  ChartNoAxesCombined,
} from "lucide-react";

import { motion } from "framer-motion";

import SearchBar from "../components/weather/SearchBar";
import Forecast from "../components/weather/Forecast";
import HourlyForecast from "../components/weather/HourlyForecast";

import TemperatureChart from "../components/charts/TemperatureChart";
import PrecipitationChart from "../components/charts/PrecipitationChart";

import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";

import useWeatherContext from "../hooks/useWeatherContext";

import {
  formatLocation,
  formatTemperature,
} from "../utils/weatherUtils";

// Forecast Summary Card
function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  color,
  background,
  index,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
        delay: index * 0.08,
      }}
      className="min-w-0 rounded-[26px] border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${background} ${color}`}
      >
        <Icon
          size={24}
          strokeWidth={1.8}
        />
      </div>

      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
        {title}
      </p>

      <h3
        className={`mt-2 text-2xl font-extrabold sm:text-3xl ${color}`}
      >
        {value}
      </h3>

      <p className="mt-2 text-xs leading-relaxed text-slate-400">
        {description}
      </p>
    </motion.div>
  );
}

// Calculate Forecast Statistics
function getForecastStatistics(weather) {
  const daily = weather?.daily;

  if (!daily) {
    return null;
  }

  const maximumTemperatures =
    (daily.temperature_2m_max || [])
      .slice(1, 6)
      .filter(Number.isFinite);

  const minimumTemperatures =
    (daily.temperature_2m_min || [])
      .slice(1, 6)
      .filter(Number.isFinite);

  const precipitation =
    (daily.precipitation_probability_max || [])
      .slice(1, 6)
      .filter(Number.isFinite);

  const highest =
    maximumTemperatures.length > 0
      ? Math.max(...maximumTemperatures)
      : null;

  const lowest =
    minimumTemperatures.length > 0
      ? Math.min(...minimumTemperatures)
      : null;

  const averageHigh =
    maximumTemperatures.length > 0
      ? maximumTemperatures.reduce(
          (total, value) => total + value,
          0
        ) / maximumTemperatures.length
      : null;

  const highestPrecipitation =
    precipitation.length > 0
      ? Math.max(...precipitation)
      : null;

  return {
    highest,
    lowest,
    averageHigh,
    highestPrecipitation,
  };
}

export default function ForecastPage() {
  const {
    weather,
    loading,
    error,
    refreshWeather,
    selectedCity,
    selectCity,
    unit,
    isFavorite,
    toggleFavorite,
  } = useWeatherContext();

  const favorite = isFavorite(selectedCity);

  const statistics =
    getForecastStatistics(weather);

  function displayTemperature(value) {
    if (!Number.isFinite(value)) {
      return "--";
    }

    return `${formatTemperature(value, unit)}${unit}`;
  }

  const summaryCards = statistics
    ? [
        {
          title: "Highest Temperature",
          value: displayTemperature(
            statistics.highest
          ),
          description:
            "Highest forecast temperature",
          icon: ArrowUp,
          color: "text-orange-500",
          background: "bg-orange-500/10",
        },
        {
          title: "Lowest Temperature",
          value: displayTemperature(
            statistics.lowest
          ),
          description:
            "Lowest forecast temperature",
          icon: ArrowDown,
          color: "text-sky-500",
          background: "bg-sky-500/10",
        },
        {
          title: "Average High",
          value: displayTemperature(
            statistics.averageHigh
          ),
          description:
            "Average daily maximum temperature",
          icon: TrendingUp,
          color: "text-violet-500",
          background: "bg-violet-500/10",
        },
        {
          title: "Peak Precipitation Chance",
          value: Number.isFinite(
            statistics.highestPrecipitation
          )
            ? `${statistics.highestPrecipitation}%`
            : "--",
          description:
            "Highest hourly probability",
          icon: CloudRain,
          color: "text-indigo-500",
          background: "bg-indigo-500/10",
        },
      ]
    : [];

  return (
    <main className="mx-auto w-full max-w-400 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

      {/* Page Header */}
      <section className="mb-8">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400">

          <ChartNoAxesCombined size={15} />

          ADVANCED WEATHER ANALYTICS

        </div>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Weather{" "}
              <span className="bg-linear-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
                Forecast.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
              Explore temperature trends,
              precipitation probabilities,
              and detailed weather predictions
              to plan your days ahead.
            </p>

          </div>

          <div className="w-full lg:max-w-md">
            <SearchBar
              onSelectCity={selectCity}
            />
          </div>

        </div>

      </section>

      {/* Selected Location */}
      <section className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">

        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
            <MapPin size={23} />
          </div>

          <div>

            <p className="text-xs text-slate-400">
              Forecast location
            </p>

            <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
              {formatLocation(selectedCity)}
            </h3>

          </div>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <span className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">

            <CalendarDays size={16} />

            Next 5 Days

          </span>

          <button
            type="button"
            onClick={() =>
              toggleFavorite(selectedCity)
            }
            aria-pressed={favorite}
            aria-label={
              favorite
                ? "Remove city from favorites"
                : "Add city to favorites"
            }
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
              favorite
                ? "border-rose-200 bg-rose-50 text-rose-500 dark:border-rose-500/20 dark:bg-rose-500/10"
                : "border-slate-200 text-slate-400 hover:border-rose-300 hover:text-rose-500 dark:border-slate-700"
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

      </section>

      {/* Loading State */}
      {loading && (
        <LoadingSpinner
          message={`Fetching forecast for ${formatLocation(
            selectedCity
          )}...`}
        />
      )}

      {/* Error State */}
      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={refreshWeather}
        />
      )}

      {/* Forecast Content */}
      {!loading && !error && weather && (
        <div className="space-y-7">

          {/* Forecast Summary */}
          <section>

            <div className="mb-4">

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Forecast Overview
              </h3>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Key weather statistics for the
                next five days
              </p>

            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 sm:gap-5">

              {summaryCards.map((card, index) => (
                <SummaryCard
                  key={card.title}
                  {...card}
                  index={index}
                />
              ))}

            </div>

          </section>

          {/* Interactive Charts */}
          <section className="grid items-stretch gap-6 xl:grid-cols-2">

            <TemperatureChart
              weather={weather}
              unit={unit}
            />

            <PrecipitationChart
              weather={weather}
            />

          </section>

          {/* Detailed Daily Forecast */}
          <Forecast
            weather={weather}
            unit={unit}
          />

          {/* Hourly Forecast */}
          <HourlyForecast
            weather={weather}
            unit={unit}
          />

          {/* Forecast Information */}
          <section className="flex flex-col items-start gap-4 rounded-3xl border border-sky-200/70 bg-linear-to-r from-sky-50 to-blue-50 p-5 dark:border-sky-500/10 dark:from-sky-500/5 dark:to-blue-500/10 sm:flex-row sm:items-center sm:p-6">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

              <CalendarDays
                size={28}
                strokeWidth={1.7}
              />

            </div>

            <div>

              <h3 className="font-bold text-slate-900 dark:text-white">
                About these forecasts
              </h3>

              <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Weather predictions are provided
                by Open-Meteo and may change as
                new forecast data becomes available.
                All forecast times are displayed
                in the selected city's local time.
              </p>

            </div>

          </section>

        </div>
      )}

    </main>
  );
}