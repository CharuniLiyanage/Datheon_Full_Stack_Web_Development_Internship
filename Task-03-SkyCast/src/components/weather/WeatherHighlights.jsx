import {
  Droplets,
  Wind,
  Gauge,
  Sun,
  Sunrise,
  Sunset,
  Cloud,
  CloudRain,
} from "lucide-react";

import { motion } from "framer-motion";

import {
  formatValue,
  formatTime,
  getWindDirection,
  getUVLevel,
} from "../../utils/weatherUtils";

export default function WeatherHighlights({ weather }) {
  if (!weather?.current || !weather?.daily) {
    return null;
  }

  const current = weather.current;
  const daily = weather.daily;

  const uvIndex = daily.uv_index_max?.[0];
  const uvLevel = getUVLevel(uvIndex);

  const highlights = [
    {
      title: "Humidity",
      value: formatValue(
        current.relative_humidity_2m,
        "%"
      ),
      description: "Moisture in the air",
      icon: Droplets,
      color: "text-blue-500",
      background: "bg-blue-500/10",
      progress: current.relative_humidity_2m,
      progressColor: "bg-blue-500",
    },
    {
      title: "Wind Speed",
      value: formatValue(
        current.wind_speed_10m,
        "km/h"
      ),
      description: `Direction: ${getWindDirection(
        current.wind_direction_10m
      )}`,
      icon: Wind,
      color: "text-teal-500",
      background: "bg-teal-500/10",
    },
    {
      title: "Air Pressure",
      value: formatValue(
        current.pressure_msl,
        "hPa"
      ),
      description: "Sea-level atmospheric pressure",
      icon: Gauge,
      color: "text-violet-500",
      background: "bg-violet-500/10",
    },
    {
      title: "UV Index",
      value: formatValue(uvIndex),
      description: uvLevel.label,
      descriptionColor: uvLevel.color,
      icon: Sun,
      color: "text-amber-500",
      background: "bg-amber-500/10",
      progress:
        uvIndex == null
          ? null
          : (uvIndex / 11) * 100,
      progressColor: "bg-amber-500",
    },
    {
      title: "Sunrise",
      value: formatTime(daily.sunrise?.[0]),
      description: "Local sunrise time",
      icon: Sunrise,
      color: "text-orange-500",
      background: "bg-orange-500/10",
    },
    {
      title: "Sunset",
      value: formatTime(daily.sunset?.[0]),
      description: "Local sunset time",
      icon: Sunset,
      color: "text-pink-500",
      background: "bg-pink-500/10",
    },
    {
      title: "Cloud Cover",
      value: formatValue(
        current.cloud_cover,
        "%"
      ),
      description: "Sky covered by clouds",
      icon: Cloud,
      color: "text-slate-500",
      background: "bg-slate-500/10",
      progress: current.cloud_cover,
      progressColor: "bg-slate-500",
    },
    {
      title: "Rain Probability",
      value: formatValue(
        daily.precipitation_probability_max?.[0],
        "%"
      ),
      description: "Today's maximum hourly chance",
      icon: CloudRain,
      color: "text-indigo-500",
      background: "bg-indigo-500/10",
      progress:
        daily.precipitation_probability_max?.[0],
      progressColor: "bg-indigo-500",
    },
  ];

  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Weather Highlights
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          A closer look at today's weather conditions.
        </p>
      </div>

      {/* Highlight Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">

        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              whileHover={{ y: -4 }}
              className="group flex min-w-0 flex-col rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:p-5"
            >

              {/* Card Icon */}
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${item.background} ${item.color}`}
              >
                <Icon size={23} strokeWidth={1.8} />
              </div>

              {/* Card Title */}
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                {item.title}
              </p>

              {/* Card Value */}
              <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {item.value}
              </h3>

              {/* Card Description */}
              <p
                className={`mt-2 text-xs leading-relaxed ${
                  item.descriptionColor ||
                  "text-slate-500 dark:text-slate-400"
                }`}
              >
                {item.description}
              </p>

              {/* Progress Bar */}
              {Number.isFinite(item.progress) && (
                <div
                  aria-hidden="true"
                  className="mt-auto pt-4"
                >
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(
                          Math.max(item.progress, 0),
                          100
                        )}%`,
                      }}
                      transition={{
                        duration: 0.8,
                        delay: 0.2,
                      }}
                      className={`h-full rounded-full ${item.progressColor}`}
                    />
                  </div>
                </div>
              )}

            </motion.article>
          );
        })}

      </div>
    </section>
  );
}