import {
  useState,
  useMemo,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Globe,
  MapPin,
  RefreshCw,
  ArrowLeftRight,
  CloudSun,
  Heart,
  Sparkles,
  Search,
} from "lucide-react";

import { motion } from "framer-motion";

import SearchBar from "../components/weather/SearchBar";

import CityWeatherCard from "../components/explore/CityWeatherCard";
import ContinentFilter from "../components/explore/ContinentFilter";
import CityComparison from "../components/explore/CityComparison";

import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";

import useCitiesWeather from "../hooks/useCitiesWeather";
import useWeatherContext from "../hooks/useWeatherContext";

import { POPULAR_CITIES } from "../data/popularCities";

// Generate unique city key
function getCityKey(city) {
  return `${city.latitude},${city.longitude}`;
}

export default function Explore() {
  const navigate = useNavigate();

  const {
    selectCity,
    favoriteCities,
  } = useWeatherContext();

  const [selectedContinent, setSelectedContinent] =
    useState("All");

  const [comparisonKeys, setComparisonKeys] =
    useState([]);

  const {
    citiesWeather,
    loading,
    error,
    lastUpdated,
    refreshWeather,
  } = useCitiesWeather(POPULAR_CITIES);

  // Filter cities by continent
  const filteredCities = useMemo(() => {
    if (selectedContinent === "All") {
      return citiesWeather;
    }

    return citiesWeather.filter(
      (city) =>
        city.continent === selectedContinent
    );
  }, [
    citiesWeather,
    selectedContinent,
  ]);

  // Get selected comparison cities
  const comparisonCities = useMemo(() => {
    return comparisonKeys
      .map((key) =>
        citiesWeather.find(
          (city) => getCityKey(city) === key
        )
      )
      .filter(Boolean);
  }, [
    comparisonKeys,
    citiesWeather,
  ]);

  // Open detailed weather forecast
  function handleViewDetails(city) {
    selectCity(city);
    navigate("/forecast");
  }

  // Select or remove comparison city
  function handleCompare(city) {
    const key = getCityKey(city);

    setComparisonKeys((previous) => {
      if (previous.includes(key)) {
        return previous.filter(
          (item) => item !== key
        );
      }

      // Keep a maximum of two cities
      if (previous.length >= 2) {
        return [
          previous[1],
          key,
        ];
      }

      return [
        ...previous,
        key,
      ];
    });
  }

  function handleRemoveComparison(city) {
    const key = getCityKey(city);

    setComparisonKeys((previous) =>
      previous.filter(
        (item) => item !== key
      )
    );
  }

  function handleClearComparison() {
    setComparisonKeys([]);
  }

  function scrollToComparison() {
    document
      .getElementById("city-comparison")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  const availableCities = citiesWeather.filter(
    (city) => city.weather?.current
  ).length;

  const overviewCards = [
    {
      title: "Popular Cities",
      value: POPULAR_CITIES.length,
      description: "Worldwide destinations",
      icon: MapPin,
      color: "text-sky-500",
      background: "bg-sky-500/10",
    },
    {
      title: "Continents",
      value: 6,
      description: "Global weather coverage",
      icon: Globe,
      color: "text-violet-500",
      background: "bg-violet-500/10",
    },
    {
      title: "Weather Available",
      value: loading ? "--" : availableCities,
      description: "Cities with current weather data",
      icon: CloudSun,
      color: "text-emerald-500",
      background: "bg-emerald-500/10",
    },
    {
      title: "Your Favorites",
      value: favoriteCities.length,
      description: "Saved weather locations",
      icon: Heart,
      color: "text-rose-500",
      background: "bg-rose-500/10",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-400 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

      {/* Page Header */}
      <section className="mb-8">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400">

          <Globe size={15} />

          WORLDWIDE WEATHER EXPLORER

        </div>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Explore the{" "}
              <span className="bg-linear-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
                World.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
              Discover weather conditions across
              the globe, explore popular cities,
              and compare weather between your
              favorite destinations.
            </p>

          </div>

          <div className="w-full lg:max-w-md">

            <SearchBar
              onSelectCity={handleViewDetails}
            />

          </div>

        </div>

      </section>

      {/* Overview Statistics */}
      <section className="mb-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

        {overviewCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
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
              className="min-w-0 rounded-[26px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >

              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${card.background} ${card.color}`}
              >
                <Icon
                  size={24}
                  strokeWidth={1.8}
                />
              </div>

              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                {card.title}
              </p>

              <h3
                className={`mt-2 text-3xl font-extrabold ${card.color}`}
              >
                {card.value}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {card.description}
              </p>

            </motion.div>
          );
        })}

      </section>

      {/* Continent Filter */}
      <div className="mb-7">

        <ContinentFilter
          selectedContinent={selectedContinent}
          onChange={setSelectedContinent}
        />

      </div>

      {/* Popular Cities Header */}
      <section className="mb-5 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            Popular Cities
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">

            {selectedContinent === "All"
              ? "Explore destinations around the world"
              : `Explore destinations in ${selectedContinent}`}

          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          {comparisonKeys.length > 0 && (
            <button
              type="button"
              onClick={scrollToComparison}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-500/10 px-4 py-2.5 text-xs font-semibold text-violet-500 transition hover:bg-violet-500/20"
            >

              <ArrowLeftRight size={17} />

              Compare ({comparisonKeys.length}/2)

            </button>
          )}

          <button
            type="button"
            onClick={refreshWeather}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-sky-300 hover:text-sky-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >

            <RefreshCw
              size={16}
              className={
                loading ? "animate-spin" : ""
              }
            />

            Refresh

          </button>

        </div>

      </section>

      {/* Last Updated */}
      {lastUpdated && !loading && !error && (
        <p className="mb-5 text-xs text-slate-400">

          Last fetched:{" "}

          {new Date(lastUpdated).toLocaleTimeString(
            [],
            {
              hour: "2-digit",
              minute: "2-digit",
            }
          )}

          {" "}· Your local time

        </p>
      )}

      {/* Loading State */}
      {loading && (
        <LoadingSpinner
          message="Fetching weather across the globe..."
        />
      )}

      {/* Error State */}
      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={refreshWeather}
        />
      )}

      {/* Popular Cities Grid */}
      {!loading &&
        !error &&
        filteredCities.length > 0 && (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">

            {filteredCities.map((city, index) => (
              <CityWeatherCard
                key={getCityKey(city)}
                city={city}
                index={index}
                onViewDetails={handleViewDetails}
                onCompare={handleCompare}
                isCompared={comparisonKeys.includes(
                  getCityKey(city)
                )}
              />
            ))}

          </section>
        )}

      {/* Empty State */}
      {!loading &&
        !error &&
        filteredCities.length === 0 && (
          <section className="flex min-h-65 flex-col items-center justify-center rounded-[28px] border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">

            <Search
              size={48}
              className="mb-4 text-slate-300"
            />

            <h3 className="text-lg font-bold">
              No Cities Found
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Try selecting another continent.
            </p>

            <button
              type="button"
              onClick={() =>
                setSelectedContinent("All")
              }
              className="mt-5 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Show All Cities
            </button>

          </section>
        )}

      {/* City Comparison */}
      {!loading && !error && (
        <div
          id="city-comparison"
          className="mt-8 scroll-mt-28"
        >

          <CityComparison
            cities={comparisonCities}
            onRemove={handleRemoveComparison}
            onClear={handleClearComparison}
          />

        </div>
      )}

      {/* Explore Information */}
      <section className="mt-8 flex flex-col items-start gap-4 rounded-3xl border border-sky-200/70 bg-linear-to-r from-sky-50 to-blue-50 p-5 dark:border-sky-500/10 dark:from-sky-500/5 dark:to-blue-500/10 sm:flex-row sm:items-center sm:p-6">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

          <Sparkles
            size={28}
            strokeWidth={1.7}
          />

        </div>

        <div>

          <h3 className="font-bold text-slate-900 dark:text-white">
            The world is yours to explore.
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Search any city worldwide to discover
            detailed weather forecasts. Save your
            favorite destinations and compare
            current weather conditions across
            different regions.
          </p>

        </div>

      </section>

    </main>
  );
}