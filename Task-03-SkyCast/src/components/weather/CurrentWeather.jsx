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
  MapPin,
  ArrowUp,
  ArrowDown,
  Thermometer,
  Clock,
} from "lucide-react";

import { motion } from "framer-motion";

import {
  getWeatherInfo,
  getWeatherIcon,
  getWeatherBackground,
  formatTemperature,
  formatDate,
  formatTime,
  formatLocation,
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

export default function CurrentWeather({
  weather,
  city,
  unit = "C",
}) {
  if (!weather?.current || !city) {
    return null;
  }

  const current = weather.current;
  const daily = weather.daily;

  const weatherInfo = getWeatherInfo(
    current.weather_code
  );

  const iconName = getWeatherIcon(
    current.weather_code,
    current.is_day
  );

  const WeatherIcon =
    WEATHER_ICONS[iconName] || Cloud;

  const background = getWeatherBackground(
    current.weather_code,
    current.is_day
  );

  return (
    <motion.section
      key={`${city.latitude}-${city.longitude}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative isolate min-h-90 overflow-hidden rounded-[32px] p-6 text-white shadow-xl sm:p-8 lg:p-10 ${background}`}
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 h-96 w-96 rounded-full bg-white/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 h-120 w-120 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5"
      />

      <div className="relative z-10">

        {/* Location and Date */}
        <div className="flex flex-wrap items-start justify-between gap-4">

          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
                CURRENT WEATHER
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin
                size={22}
                className="shrink-0 text-white/80"
              />

              <h2 className="text-2xl font-bold sm:text-3xl">
                {formatLocation(city)}
              </h2>
            </div>

            <p className="mt-2 text-sm text-white/80 sm:text-base">
              {formatDate(current.time)}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
            <Clock size={16} />

            {formatTime(current.time)}
          </div>
        </div>

        {/* Main Weather Information */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">

          <div className="w-full sm:w-auto">

            {/* Temperature */}
            <div className="flex items-start">
              <span className="text-7xl leading-none font-extrabold tracking-tighter sm:text-8xl lg:text-9xl">
                {formatTemperature(
                  current.temperature_2m,
                  unit
                )}
              </span>

              <span className="mt-2 text-3xl font-medium text-white/70 sm:text-4xl">
                {unit}
              </span>
            </div>

            {/* Weather Condition */}
            <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">
              {weatherInfo.label}
            </h3>

            {/* Feels Like */}
            <div className="mt-3 flex items-center gap-2 text-sm text-white/80 sm:text-base">
              <Thermometer size={18} />

              <span>
                Feels like{" "}
                {formatTemperature(
                  current.apparent_temperature,
                  unit
                )}
                {unit}
              </span>
            </div>
          </div>

          {/* Animated Weather Icon */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-44 w-44 shrink-0 items-center justify-center sm:h-52 sm:w-52"
          >
            <div className="absolute inset-0 rounded-full bg-white/15 blur-3xl" />

            <WeatherIcon
              aria-hidden="true"
              strokeWidth={1.3}
              className={`relative h-36 w-36 drop-shadow-2xl sm:h-44 sm:w-44 ${
                iconName === "sun"
                  ? "text-yellow-200"
                  : iconName === "moon"
                  ? "text-yellow-100"
                  : "text-white"
              }`}
            />
          </motion.div>
        </div>

        {/* Daily High and Low Temperatures */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-md sm:gap-4">

          <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ArrowUp
                size={21}
                className="text-orange-200"
              />
            </div>

            <div>
              <p className="text-xs text-white/70">
                Today's High
              </p>

              <p className="text-xl font-bold">
                {formatTemperature(
                  daily?.temperature_2m_max?.[0],
                  unit
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ArrowDown
                size={21}
                className="text-sky-200"
              />
            </div>

            <div>
              <p className="text-xs text-white/70">
                Today's Low
              </p>

              <p className="text-xl font-bold">
                {formatTemperature(
                  daily?.temperature_2m_min?.[0],
                  unit
                )}
              </p>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}