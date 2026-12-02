import {
  useState,
  useMemo,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  Heart,
  Globe,
  CloudSun,
  MapPin,
  Plus,
  Sparkles,
  CheckCircle,
} from "lucide-react";

import { motion } from "framer-motion";

// Components
import SearchBar from "../components/weather/SearchBar";
import CityWeatherCard from "../components/explore/CityWeatherCard";

import FavoritesEmptyState from "../components/favorites/FavoritesEmptyState";
import FavoritesControls from "../components/favorites/FavoritesControls";

import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";

// Hooks
import useWeatherContext from "../hooks/useWeatherContext";
import useCitiesWeather from "../hooks/useCitiesWeather";

// Unique City Key
function getCityKey(city) {
  return `${city.latitude},${city.longitude}`;
}

export default function Favorites() {
  const navigate = useNavigate();

  const {
    favoriteCities,
    addFavorite,
    isFavorite,
    clearFavorites,
    selectCity,
  } = useWeatherContext();

  const [sortBy, setSortBy] =
    useState("recent");

  const [notification, setNotification] =
    useState("");

  const {
    citiesWeather,
    loading,
    error,
    lastUpdated,
    refreshWeather,
  } = useCitiesWeather(favoriteCities);

  // Add Favorite City
  function handleAddFavorite(city) {
    if (isFavorite(city)) {
      setNotification(
        `${city.name} is already in your favorites.`
      );

      return;
    }

    addFavorite(city);

    setNotification(
      `${city.name} added to your favorites!`
    );
  }

  // Open Detailed Forecast
  function handleViewDetails(city) {
    selectCity(city);

    navigate("/forecast");
  }

  // Clear All Favorites
  function handleClearAll() {
    const confirmed = window.confirm(
      "Are you sure you want to remove all your favorite cities?"
    );

    if (!confirmed) {
      return;
    }

    clearFavorites();

    setNotification(
      "All favorite cities have been removed."
    );
  }

  // Sort Favorite Cities
  const sortedCities = useMemo(() => {
    const cities = [...citiesWeather];

    switch (sortBy) {
      case "name-asc":
        return cities.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      case "name-desc":
        return cities.sort((a, b) =>
          b.name.localeCompare(a.name)
        );

      case "temperature-high":
      case "temperature-low":
        return cities.sort((a, b) => {
          const first =
            a.weather?.current?.temperature_2m;

          const second =
            b.weather?.current?.temperature_2m;

          const firstValid =
            Number.isFinite(first);

          const secondValid =
            Number.isFinite(second);

          // Unavailable temperatures appear last
          if (!firstValid && !secondValid) {
            return 0;
          }

          if (!firstValid) {
            return 1;
          }

          if (!secondValid) {
            return -1;
          }

          return sortBy === "temperature-high"
            ? second - first
            : first - second;
        });

      default:
        return cities;
    }
  }, [citiesWeather, sortBy]);

  // Statistics
  const countryCount = new Set(
    favoriteCities
      .map(
        (city) =>
          city.country_code || city.country
      )
      .filter(Boolean)
  ).size;

  const availableCount = citiesWeather.filter(
    (city) => city.weather?.current
  ).length;

  const overviewCards = [
    {
      title: "Favorite Cities",
      value: favoriteCities.length,
      description: "Your saved locations",
      icon: Heart,
      color: "text-rose-500",
      background: "bg-rose-500/10",
    },
    {
      title: "Countries",
      value: countryCount,
      description: "Countries in your collection",
      icon: Globe,
      color: "text-violet-500",
      background: "bg-violet-500/10",
    },
    {
      title: "Weather Available",
      value: loading ? "--" : availableCount,
      description: "Locations with weather data",
      icon: CloudSun,
      color: "text-emerald-500",
      background: "bg-emerald-500/10",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-400 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

      {/* Page Header */}
      <section className="mb-8">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-500 dark:border-rose-500/20 dark:bg-rose-500/10">

          <Heart size={15} />

          YOUR PERSONAL WEATHER COLLECTION

        </div>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Favorite{" "}
              <span className="bg-linear-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent">
                Locations.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
              Keep your favorite places close.
              Access current weather information
              for all your saved cities in one
              convenient location.
            </p>

          </div>

          {/* Add Favorite Search */}
          <div className="w-full lg:max-w-md">

            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">

              <Plus
                size={16}
                className="text-rose-500"
              />

              Add a Favorite City

            </div>

            <SearchBar
              onSelectCity={handleAddFavorite}
            />

          </div>

        </div>

      </section>

      {/* Notification */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-500/20 dark:bg-sky-500/10"
        >

          <div className="flex items-center gap-3">

            <CheckCircle
              size={20}
              className="shrink-0 text-sky-500"
            />

            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
              {notification}
            </p>

          </div>

          <button
            type="button"
            onClick={() => setNotification("")}
            className="text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
          >
            Dismiss
          </button>

        </motion.div>
      )}

      {/* Overview Statistics */}
      <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5">

        {overviewCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: index * 0.08,
              }}
              className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >

              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${card.background} ${card.color}`}
              >

                <Icon
                  size={24}
                  strokeWidth={1.8}
                />

              </div>

              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.title}
              </p>

              <h3
                className={`mt-2 text-3xl font-extrabold ${card.color}`}
              >
                {card.value}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {card.description}
              </p>

            </motion.div>
          );
        })}

      </section>

      {/* Empty State */}
      {favoriteCities.length === 0 ? (
        <FavoritesEmptyState />
      ) : (
        <>

          {/* Favorites Controls */}
          <div className="mb-7">

            <FavoritesControls
              count={favoriteCities.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onRefresh={refreshWeather}
              onClearAll={handleClearAll}
              loading={loading}
              lastUpdated={lastUpdated}
            />

          </div>

          {/* Loading State */}
          {loading && (
            <LoadingSpinner
              message="Fetching weather for your favorite cities..."
            />
          )}

          {/* Error State */}
          {!loading && error && (
            <>

              <ErrorMessage
                message={error}
                onRetry={refreshWeather}
              />

              {/* Allow managing favorites even
                  when the weather API fails */}
              <section className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">

                {favoriteCities.map(
                  (city, index) => (
                    <CityWeatherCard
                      key={getCityKey(city)}
                      city={city}
                      index={index}
                      onViewDetails={
                        handleViewDetails
                      }
                    />
                  )
                )}

              </section>

            </>
          )}

          {/* Favorite Weather Cards */}
          {!loading && !error && (
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">

              {sortedCities.map(
                (city, index) => (
                  <CityWeatherCard
                    key={getCityKey(city)}
                    city={city}
                    index={index}
                    onViewDetails={
                      handleViewDetails
                    }
                  />
                )
              )}

            </section>
          )}

          {/* Explore More Cities */}
          <section className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:p-6">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

                <MapPin
                  size={27}
                  strokeWidth={1.8}
                />

              </div>

              <div>

                <h3 className="font-bold text-slate-900 dark:text-white">
                  Discover More Places
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Explore popular cities and
                  expand your weather collection.
                </p>

              </div>

            </div>

            <Link
              to="/explore"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg"
            >

              <Globe size={18} />

              Explore Cities

            </Link>

          </section>

        </>
      )}

      {/* Information Banner */}
      <section className="mt-8 flex flex-col items-start gap-4 rounded-3xl border border-rose-200/70 bg-linear-to-r from-rose-50 to-pink-50 p-5 dark:border-rose-500/10 dark:from-rose-500/5 dark:to-pink-500/10 sm:flex-row sm:items-center sm:p-6">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">

          <Sparkles
            size={27}
            strokeWidth={1.7}
          />

        </div>

        <div>

          <h3 className="font-bold text-slate-900 dark:text-white">
            Your Places. Your Weather.
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Your favorite locations are saved
            automatically on this device.
            Come back anytime to check the weather
            in the places that matter to you.
          </p>

        </div>

      </section>

    </main>
  );
}