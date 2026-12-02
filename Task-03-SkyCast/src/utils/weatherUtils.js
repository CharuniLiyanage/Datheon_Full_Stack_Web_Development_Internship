// WMO weather code descriptions
const WEATHER_CODES = {
  0: { label: "Clear Sky", type: "clear" },
  1: { label: "Mainly Clear", type: "clear" },
  2: { label: "Partly Cloudy", type: "partly-cloudy" },
  3: { label: "Overcast", type: "cloudy" },

  45: { label: "Fog", type: "fog" },
  48: { label: "Depositing Rime Fog", type: "fog" },

  51: { label: "Light Drizzle", type: "drizzle" },
  53: { label: "Moderate Drizzle", type: "drizzle" },
  55: { label: "Heavy Drizzle", type: "drizzle" },

  56: { label: "Light Freezing Drizzle", type: "drizzle" },
  57: { label: "Heavy Freezing Drizzle", type: "drizzle" },

  61: { label: "Light Rain", type: "rain" },
  63: { label: "Moderate Rain", type: "rain" },
  65: { label: "Heavy Rain", type: "rain" },

  66: { label: "Light Freezing Rain", type: "rain" },
  67: { label: "Heavy Freezing Rain", type: "rain" },

  71: { label: "Light Snow", type: "snow" },
  73: { label: "Moderate Snow", type: "snow" },
  75: { label: "Heavy Snow", type: "snow" },
  77: { label: "Snow Grains", type: "snow" },

  80: { label: "Light Rain Showers", type: "rain" },
  81: { label: "Moderate Rain Showers", type: "rain" },
  82: { label: "Heavy Rain Showers", type: "rain" },

  85: { label: "Light Snow Showers", type: "snow" },
  86: { label: "Heavy Snow Showers", type: "snow" },

  95: { label: "Thunderstorm", type: "thunderstorm" },
  96: { label: "Thunderstorm with Hail", type: "thunderstorm" },
  99: { label: "Severe Thunderstorm with Hail", type: "thunderstorm" },
};

// Get weather description and type
export function getWeatherInfo(code) {
  return (
    WEATHER_CODES[code] || {
      label: "Unknown Weather",
      type: "unknown",
    }
  );
}

// Get weather icon name
export function getWeatherIcon(code, isDay = 1) {
  const { type } = getWeatherInfo(code);

  switch (type) {
    case "clear":
      return isDay ? "sun" : "moon";

    case "partly-cloudy":
      return isDay ? "cloud-sun" : "cloud-moon";

    case "cloudy":
      return "cloud";

    case "fog":
      return "cloud-fog";

    case "drizzle":
      return "cloud-drizzle";

    case "rain":
      return "cloud-rain";

    case "snow":
      return "cloud-snow";

    case "thunderstorm":
      return "cloud-lightning";

    default:
      return "cloud";
  }
}

// Convert Celsius to Fahrenheit
export function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

// Format temperature
export function formatTemperature(value, unit = "C") {
  if (value === null || value === undefined) {
    return "--";
  }

  const temperature =
    unit === "F" ? toFahrenheit(value) : value;

  return `${Math.round(temperature)}°`;
}

// Format numeric weather values
export function formatValue(value, unit = "") {
  if (value === null || value === undefined) {
    return "--";
  }

  return `${Math.round(value)}${unit ? ` ${unit}` : ""}`;
}

// Format date using the forecast location's calendar date
export function formatDate(date, options = {}) {
  if (!date) return "--";

  const parsedDate = new Date(
    `${date.slice(0, 10)}T00:00:00Z`
  );

  if (Number.isNaN(parsedDate.getTime())) {
    return "--";
  }

  return parsedDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    ...options,
    timeZone: "UTC",
  });
}

// Format API local time without changing its timezone
export function formatTime(dateTime) {
  if (!dateTime) return "--";

  const time = dateTime.split("T")[1];

  if (!time) return "--";

  const [hours, minutes] = time.split(":").map(Number);

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return "--";
  }

  const period = hours >= 12 ? "PM" : "AM";
  const formattedHour = hours % 12 || 12;

  return `${formattedHour}:${String(minutes).padStart(
    2,
    "0"
  )} ${period}`;
}

// Convert wind direction degrees into compass direction
export function getWindDirection(degrees) {
  if (degrees === null || degrees === undefined) {
    return "--";
  }

  const directions = [
    "N", "NNE", "NE", "ENE",
    "E", "ESE", "SE", "SSE",
    "S", "SSW", "SW", "WSW",
    "W", "WNW", "NW", "NNW",
  ];

  const normalized = ((degrees % 360) + 360) % 360;

  return directions[
    Math.round(normalized / 22.5) % 16
  ];
}

// Get UV index risk level
export function getUVLevel(value) {
  if (value === null || value === undefined) {
    return {
      label: "Unavailable",
      color: "text-slate-400",
    };
  }

  if (value < 3) {
    return {
      label: "Low",
      color: "text-green-500",
    };
  }

  if (value < 6) {
    return {
      label: "Moderate",
      color: "text-yellow-500",
    };
  }

  if (value < 8) {
    return {
      label: "High",
      color: "text-orange-500",
    };
  }

  if (value < 11) {
    return {
      label: "Very High",
      color: "text-red-500",
    };
  }

  return {
    label: "Extreme",
    color: "text-purple-500",
  };
}

// Dynamic weather backgrounds
export function getWeatherBackground(code, isDay = 1) {
  const { type } = getWeatherInfo(code);

  if (!isDay) {
    return "bg-linear-to-br from-slate-950 via-indigo-950 to-blue-900";
  }

  switch (type) {
    case "clear":
      return "bg-linear-to-br from-sky-400 via-blue-500 to-blue-700";

    case "partly-cloudy":
      return "bg-linear-to-br from-sky-300 via-blue-500 to-indigo-600";

    case "cloudy":
      return "bg-linear-to-br from-slate-400 via-slate-500 to-slate-700";

    case "fog":
      return "bg-linear-to-br from-slate-300 via-slate-500 to-slate-600";

    case "drizzle":
    case "rain":
      return "bg-linear-to-br from-slate-500 via-blue-700 to-slate-900";

    case "snow":
      return "bg-linear-to-br from-sky-300 via-blue-400 to-indigo-600";

    case "thunderstorm":
      return "bg-linear-to-br from-slate-700 via-indigo-950 to-slate-950";

    default:
      return "bg-linear-to-br from-sky-400 via-blue-600 to-slate-900";
  }
}

// Format city name
export function formatLocation(city) {
  if (!city) return "";

  return [city.name, city.country]
    .filter(Boolean)
    .join(", ");
}