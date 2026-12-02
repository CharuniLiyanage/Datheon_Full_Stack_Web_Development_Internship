import {
  useState,
  useEffect,
  useCallback,
} from "react";

import {
  getCitiesWeather,
} from "../services/weatherApi";

// Cache duration: 5 minutes
const CACHE_DURATION = 5 * 60 * 1000;

// Temporary in-memory cache
const weatherCache = new Map();

// Generate a unique key for a city list
function createCacheKey(cities) {
  return JSON.stringify(
    cities.map((city) => ({
      id: city.id,
      latitude: city.latitude,
      longitude: city.longitude,
    }))
  );
}

// Retrieve valid cached data
function getCachedWeather(key) {
  const cached = weatherCache.get(key);

  if (!cached) {
    return null;
  }

  const isExpired =
    Date.now() - cached.timestamp >
    CACHE_DURATION;

  if (isExpired) {
    weatherCache.delete(key);
    return null;
  }

  return cached;
}

export default function useCitiesWeather(cities) {
  const [requestVersion, setRequestVersion] =
    useState(0);

  const cacheKey = createCacheKey(cities);

  const requestKey =
    `${cacheKey}:${requestVersion}`;

  const [result, setResult] = useState(() => {
    const cached = getCachedWeather(cacheKey);

    if (!cached) {
      return null;
    }

    return {
      key: requestKey,
      data: cached.data,
      error: null,
      updatedAt: cached.updatedAt,
    };
  });

  useEffect(() => {
    if (!cities.length) {
      return;
    }

    const controller = new AbortController();

    async function fetchCitiesWeather() {
      try {
        const cached =
          getCachedWeather(cacheKey);

        const cachedData = cached?.data;

        const hasCompleteCache =
          cachedData?.length === cities.length;

        let data;
        let updatedAt;

        if (hasCompleteCache) {
          data = cachedData;
          updatedAt = cached.updatedAt;
        } else {
          data = await getCitiesWeather(
            cities,
            controller.signal
          );

          updatedAt = new Date().toISOString();

          if (!controller.signal.aborted) {
            weatherCache.set(cacheKey, {
              data,
              updatedAt,
              timestamp: Date.now(),
            });
          }
        }

        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            data,
            error: null,
            updatedAt,
          });
        }
      } catch (error) {
        if (
          error.name === "AbortError" ||
          controller.signal.aborted
        ) {
          return;
        }

        setResult({
          key: requestKey,
          data: [],
          error:
            error.message ||
            "Unable to load city weather.",
          updatedAt: null,
        });
      }
    }

    fetchCitiesWeather();

    return () => {
      controller.abort();
    };
  }, [
    cities,
    cacheKey,
    requestKey,
  ]);

  // Refresh weather and bypass cache
  const refreshWeather = useCallback(() => {
    weatherCache.delete(cacheKey);

    setRequestVersion(
      (previousVersion) =>
        previousVersion + 1
    );
  }, [cacheKey]);

  const currentResult =
    result?.key === requestKey
      ? result
      : null;

  return {
    citiesWeather:
      cities.length > 0
        ? currentResult?.data || []
        : [],

    loading:
      cities.length > 0 &&
      currentResult === null,

    error:
      currentResult?.error || null,

    lastUpdated:
      currentResult?.updatedAt || null,

    refreshWeather,
  };
}