const GEOCODING_API =
  "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
  "https://api.open-meteo.com/v1/forecast";

// Search Cities
export async function searchCities(query, signal) {
  if (!query.trim()) {
    return [];
  }

  const params = new URLSearchParams({
    name: query.trim(),
    count: "8",
    language: "en",
    format: "json",
  });

  const response = await fetch(
    `${GEOCODING_API}?${params}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(
      "Unable to search cities. Please try again."
    );
  }

  const data = await response.json();

  return data.results || [];
}

// Get Detailed Weather Forecast
export async function getWeather(
  latitude,
  longitude,
  signal
) {
  const params = new URLSearchParams({
    latitude: String(latitude),

    longitude: String(longitude),

    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "cloud_cover",
      "surface_pressure",
      "pressure_msl",
      "wind_speed_10m",
      "wind_direction_10m",
      "wind_gusts_10m",
    ].join(","),

    hourly: [
      "temperature_2m",
      "relative_humidity_2m",
      "weather_code",
      "precipitation_probability",
      "wind_speed_10m",
      "is_day",
    ].join(","),

    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "sunrise",
      "sunset",
      "uv_index_max",
      "precipitation_probability_max",
      "wind_speed_10m_max",
    ].join(","),

    timezone: "auto",
    forecast_days: "6",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh",
    precipitation_unit: "mm",
  });

  const response = await fetch(
    `${WEATHER_API}?${params}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(
      "Unable to retrieve weather information. Please try again."
    );
  }

  const data = await response.json();

  if (
    !data.current ||
    !data.daily ||
    !data.hourly
  ) {
    throw new Error(
      "Weather information is unavailable."
    );
  }

  return data;
}

// Get Current Weather for Multiple Cities
export async function getCitiesWeather(
  cities,
  signal
) {
  if (!Array.isArray(cities) || !cities.length) {
    return [];
  }

  const params = new URLSearchParams({
    latitude: cities
      .map((city) => city.latitude)
      .join(","),

    longitude: cities
      .map((city) => city.longitude)
      .join(","),

    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "weather_code",
      "wind_speed_10m",
      "cloud_cover",
      "pressure_msl",
    ].join(","),

    daily: [
      "temperature_2m_max",
      "temperature_2m_min",
    ].join(","),

    timezone: "auto",
    forecast_days: "1",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh",
  });

  const response = await fetch(
    `${WEATHER_API}?${params}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(
      "Unable to retrieve city weather information."
    );
  }

  const data = await response.json();

  const weatherResults = Array.isArray(data)
    ? data
    : [data];

  if (weatherResults.length !== cities.length) {
    throw new Error(
      "Incomplete city weather information received."
    );
  }

  return cities.map((city, index) => {
    const cityWeather = weatherResults[index];

    return {
      ...city,

      weather: cityWeather?.current
        ? {
            current: cityWeather.current,
            daily: cityWeather.daily,
            timezone: cityWeather.timezone,
          }
        : null,
    };
  });
}