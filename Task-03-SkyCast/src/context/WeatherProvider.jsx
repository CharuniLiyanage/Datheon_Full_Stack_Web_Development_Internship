import { useEffect } from "react";

import WeatherContext from "./WeatherContext";

import useLocalStorage from "../hooks/useLocalStorage";
import useWeather from "../hooks/useWeather";

// Default Location
const DEFAULT_CITY = {
  id: 1248991,
  name: "Colombo",
  country: "Sri Lanka",
  country_code: "LK",
  admin1: "Western Province",
  latitude: 6.93548,
  longitude: 79.84868,
  timezone: "Asia/Colombo",
};

// Validate Location
function isValidCity(city) {
  return (
    city &&
    typeof city.name === "string" &&
    city.name.trim().length > 0 &&
    Number.isFinite(city.latitude) &&
    Number.isFinite(city.longitude) &&
    Math.abs(city.latitude) <= 90 &&
    Math.abs(city.longitude) <= 180
  );
}

// Normalize City Name
function normalizeName(value) {
  return String(value || "")
    .normalize("NFKC")
    .trim()
    .toLowerCase();
}

// Check Whether Two Locations Represent the Same City
function isSameCity(first, second) {
  if (!isValidCity(first) || !isValidCity(second)) {
    return false;
  }

  // Match identical coordinates
  if (
    first.latitude === second.latitude &&
    first.longitude === second.longitude
  ) {
    return true;
  }

  // Match identical city IDs
  if (
    first.id != null &&
    second.id != null &&
    String(first.id) === String(second.id)
  ) {
    return true;
  }

  const sameName =
    normalizeName(first.name) ===
    normalizeName(second.name);

  const sameCountry =
    first.country_code && second.country_code
      ? normalizeName(first.country_code) ===
        normalizeName(second.country_code)
      : Boolean(first.country && second.country) &&
        normalizeName(first.country) ===
        normalizeName(second.country);

  const latitudeDifference = Math.abs(
    first.latitude - second.latitude
  );

  const longitudeDifference = Math.abs(
    first.longitude - second.longitude
  );

  // Match nearby coordinates with the same city name
  return (
    sameName &&
    sameCountry &&
    latitudeDifference < 0.1 &&
    longitudeDifference < 0.1
  );
}

// Keep Only Location Information
function sanitizeCity(city) {
  if (!isValidCity(city)) {
    return null;
  }

  return {
    id: city.id ?? `${city.latitude},${city.longitude}`,
    name: city.name,
    country: city.country || "",
    country_code: city.country_code || "",
    admin1: city.admin1 || "",
    latitude: city.latitude,
    longitude: city.longitude,
    timezone: city.timezone || "",
    continent: city.continent || "",
    flag: city.flag || "",
  };
}

// Remove Invalid and Duplicate Locations
function normalizeCityList(cities) {
  if (!Array.isArray(cities)) {
    return [];
  }

  const result = [];

  for (const item of cities) {
    const city = sanitizeCity(item);

    if (
      city &&
      !result.some((existing) =>
        isSameCity(existing, city)
      )
    ) {
      result.push(city);
    }
  }

  return result;
}

export default function WeatherProvider({
  children,
}) {
  // Application Preferences
  const [theme, setTheme] = useLocalStorage(
    "skycast-theme",
    "light"
  );

  const [unit, setUnit] = useLocalStorage(
    "skycast-temperature-unit",
    "C"
  );

  // Location Preferences
  const [defaultCity, setDefaultCity] =
    useLocalStorage(
      "skycast-default-city",
      DEFAULT_CITY
    );

  const [selectedCity, setSelectedCity] =
    useLocalStorage(
      "skycast-selected-city",
      defaultCity
    );

  // Recent and Favorite Cities
  const [recentCities, setRecentCities] =
    useLocalStorage(
      "skycast-recent-cities",
      []
    );

  const [favoriteCities, setFavoriteCities] =
    useLocalStorage(
      "skycast-favorite-cities",
      []
    );

  // Current Weather
  const {
    weather,
    loading,
    error,
    lastUpdated,
    refreshWeather,
  } = useWeather(selectedCity);

  // Clean Previously Stored Location Data
  useEffect(() => {
    setFavoriteCities((previous) => {
      const cleaned = normalizeCityList(previous);

      return JSON.stringify(previous) ===
        JSON.stringify(cleaned)
        ? previous
        : cleaned;
    });

    setRecentCities((previous) => {
      const cleaned =
        normalizeCityList(previous).slice(0, 6);

      return JSON.stringify(previous) ===
        JSON.stringify(cleaned)
        ? previous
        : cleaned;
    });
  }, [setFavoriteCities, setRecentCities]);

  // Apply Application Theme
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    document.documentElement.style.colorScheme =
      theme === "dark" ? "dark" : "light";
  }, [theme]);

  // Theme Management
  function toggleTheme() {
    setTheme((previousTheme) =>
      previousTheme === "dark"
        ? "light"
        : "dark"
    );
  }

  function changeTheme(newTheme) {
    if (
      newTheme === "light" ||
      newTheme === "dark"
    ) {
      setTheme(newTheme);
    }
  }

  // Temperature Unit Management
  function changeUnit(newUnit) {
    if (
      newUnit === "C" ||
      newUnit === "F"
    ) {
      setUnit(newUnit);
    }
  }

  // Select City
  function selectCity(city) {
    const location = sanitizeCity(city);

    if (!location) {
      return;
    }

    if (
      location.latitude === selectedCity?.latitude &&
      location.longitude === selectedCity?.longitude
    ) {
      refreshWeather();
    }

    setSelectedCity(location);

    setRecentCities((previous) =>
      [
        location,
        ...normalizeCityList(previous).filter(
          (item) => !isSameCity(item, location)
        ),
      ].slice(0, 6)
    );
  }

  // Remove Recent City
  function removeRecentCity(city) {
    setRecentCities((previous) =>
      normalizeCityList(previous).filter(
        (item) => !isSameCity(item, city)
      )
    );
  }

  // Clear Recent Cities
  function clearRecentCities() {
    setRecentCities([]);
  }

  // Check Favorite Status
  function isFavorite(city) {
    return (
      Array.isArray(favoriteCities) &&
      favoriteCities.some((item) =>
        isSameCity(item, city)
      )
    );
  }

  // Add Favorite
  function addFavorite(city) {
    const location = sanitizeCity(city);

    if (!location) {
      return;
    }

    setFavoriteCities((previous) => {
      const cities = normalizeCityList(previous);

      const alreadyExists = cities.some(
        (item) => isSameCity(item, location)
      );

      if (alreadyExists) {
        return cities;
      }

      return [location, ...cities];
    });
  }

  // Remove Favorite
  function removeFavorite(city) {
    setFavoriteCities((previous) =>
      normalizeCityList(previous).filter(
        (item) => !isSameCity(item, city)
      )
    );
  }

  // Toggle Favorite
  function toggleFavorite(city) {
    const location = sanitizeCity(city);

    if (!location) {
      return;
    }

    setFavoriteCities((previous) => {
      const cities = normalizeCityList(previous);

      const alreadyExists = cities.some(
        (item) => isSameCity(item, location)
      );

      if (alreadyExists) {
        return cities.filter(
          (item) => !isSameCity(item, location)
        );
      }

      return [location, ...cities];
    });
  }

  // Clear All Favorites
  function clearFavorites() {
    setFavoriteCities([]);
  }

  // Change Default Location
  function changeDefaultCity(city) {
    const location = sanitizeCity(city);

    if (location) {
      setDefaultCity(location);
    }
  }

  // Select Default Location
  function selectDefaultCity() {
    selectCity(defaultCity);
  }

  // Reset Application Preferences
  function resetPreferences() {
    setTheme("light");

    setUnit("C");

    setDefaultCity(DEFAULT_CITY);

    setSelectedCity(DEFAULT_CITY);

    refreshWeather();
  }

  // Shared Context
  const contextValue = {
    // Weather
    weather,
    loading,
    error,
    lastUpdated,
    refreshWeather,

    // Theme
    theme,
    toggleTheme,
    changeTheme,

    // Temperature Unit
    unit,
    changeUnit,

    // Selected City
    selectedCity,
    selectCity,

    // Default City
    defaultCity,
    changeDefaultCity,
    selectDefaultCity,

    // Recent Cities
    recentCities,
    removeRecentCity,
    clearRecentCities,

    // Favorite Cities
    favoriteCities,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,

    // Preferences
    resetPreferences,
  };

  return (
    <WeatherContext.Provider value={contextValue}>
      {children}
    </WeatherContext.Provider>
  );
}