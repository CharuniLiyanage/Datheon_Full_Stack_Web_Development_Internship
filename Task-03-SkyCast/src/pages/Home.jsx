import {
  CloudSun,
  MapPin,
  Clock,
  Globe2,
  Sparkles,
  Heart,
} from "lucide-react";

import SearchBar from "../components/weather/SearchBar";
import CurrentWeather from "../components/weather/CurrentWeather";
import WeatherHighlights from "../components/weather/WeatherHighlights";
import Forecast from "../components/weather/Forecast";
import HourlyForecast from "../components/weather/HourlyForecast";
import RecentSearches from "../components/weather/RecentSearches";

import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";

import useWeatherContext from "../hooks/useWeatherContext";

import { formatLocation } from "../utils/weatherUtils";

export default function Home() {
  const {
    weather,
    loading,
    error,
    lastUpdated,
    refreshWeather,
    unit,
    selectedCity,
    selectCity,
    recentCities,
    removeRecentCity,
    clearRecentCities,
    isFavorite,
    toggleFavorite,
  } = useWeatherContext();

  const favorite = isFavorite(selectedCity);

  const updatedTime = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString(
        "en-US",
        {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: weather?.timezone || "UTC",
        }
      )
    : null;

  return (
    <main className="mx-auto w-full max-w-400 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

      {/* Welcome Section */}
      <section className="mb-8">

        <div className="mb-5 flex flex-wrap items-center gap-2">

          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400">
            <Sparkles size={14} />
            SMART WEATHER DASHBOARD
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <Globe2 size={14} />
            Worldwide Coverage
          </span>

        </div>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Explore the{" "}
              <span className="bg-linear-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
                weather.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
              Discover current weather conditions,
              detailed forecasts, and everything
              happening in the skies around you.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            <SearchBar
              onSelectCity={selectCity}
            />
          </div>

        </div>
      </section>

      {/* Location Information */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

        <div className="flex flex-wrap items-center gap-3">

          <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">

            <MapPin
              size={17}
              className="shrink-0 text-sky-500"
            />

            <span>
              Showing weather for{" "}
              <strong className="text-slate-900 dark:text-white">
                {formatLocation(selectedCity)}
              </strong>
            </span>

          </div>

          {/* Favorite Button */}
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
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              favorite
                ? "border-rose-200 bg-rose-50 text-rose-500 dark:border-rose-500/20 dark:bg-rose-500/10"
                : "border-slate-200 bg-white text-slate-500 hover:border-rose-300 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900"
            }`}
          >
            <Heart
              size={16}
              className={
                favorite ? "fill-current" : ""
              }
            />

            {favorite
              ? "Saved"
              : "Add to Favorites"}
          </button>

        </div>

        {updatedTime && !loading && !error && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">

            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>

            <Clock size={14} />

            Last fetched at {updatedTime} (city time)

          </div>
        )}

      </div>

      {/* Loading State */}
      {loading && (
        <LoadingSpinner
          message={`Fetching weather information for ${formatLocation(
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

      {/* Weather Dashboard */}
      {!loading && !error && weather && (
        <div className="space-y-7">

          <div className="grid items-start gap-6 xl:grid-cols-2">

            <CurrentWeather
              weather={weather}
              city={selectedCity}
              unit={unit}
            />

            <Forecast
              weather={weather}
              unit={unit}
            />

          </div>

          <HourlyForecast
            weather={weather}
            unit={unit}
          />

          <WeatherHighlights
            weather={weather}
          />

        </div>
      )}

      {/* Recent Searches */}
      {recentCities.length > 0 && (
        <div className="mt-7">

          <RecentSearches
            cities={recentCities}
            selectedCity={selectedCity}
            onSelectCity={selectCity}
            onRemoveCity={removeRecentCity}
            onClearAll={clearRecentCities}
          />

        </div>
      )}

      {/* Weather Information Banner */}
      <section className="mt-8 flex flex-col items-start gap-4 rounded-3xl border border-sky-200/70 bg-linear-to-r from-sky-50 to-blue-50 p-5 dark:border-sky-500/10 dark:from-sky-500/5 dark:to-blue-500/10 sm:flex-row sm:items-center sm:p-6">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">
          <CloudSun
            size={30}
            strokeWidth={1.7}
          />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Stay ahead of the weather.
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Explore weather forecasts for cities
            around the world and plan your day
            with confidence. Weather data is
            provided by Open-Meteo.
          </p>
        </div>

      </section>

    </main>
  );
}