import {
  Thermometer,
  CloudSun,
  CheckCircle,
  ArrowLeftRight,
  Info,
} from "lucide-react";

import { motion } from "framer-motion";

import useWeatherContext from "../../hooks/useWeatherContext";

import {
  formatTemperature,
} from "../../utils/weatherUtils";

const TEMPERATURE_UNITS = [
  {
    value: "C",
    symbol: "°C",
    title: "Celsius",
    description: "Metric temperature scale",
  },
  {
    value: "F",
    symbol: "°F",
    title: "Fahrenheit",
    description: "Imperial temperature scale",
  },
];

export default function TemperatureSettings() {
  const {
    unit,
    changeUnit,
  } = useWeatherContext();

  const sampleTemperature = 28;

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
    >

      {/* Section Header */}
      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">

          <Thermometer
            size={26}
            strokeWidth={1.8}
          />

        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            Temperature Units
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Select your preferred temperature
            measurement unit.
          </p>

        </div>

      </div>

      {/* Temperature Unit Selection */}
      <div
        role="group"
        aria-label="Temperature unit"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >

        {TEMPERATURE_UNITS.map((item) => {
          const isSelected =
            unit === item.value;

          return (
            <motion.button
              key={item.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                changeUnit(item.value)
              }
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className={`rounded-[22px] border-2 p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 ${
                isSelected
                  ? "border-sky-500 bg-sky-50/50 shadow-sm dark:bg-sky-500/5"
                  : "border-slate-200 hover:border-sky-300 dark:border-slate-700 dark:hover:border-sky-500/50"
              }`}
            >

              <div className="mb-5 flex items-center justify-between">

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-extrabold ${
                    item.value === "C"
                      ? "bg-sky-500/10 text-sky-500"
                      : "bg-orange-500/10 text-orange-500"
                  }`}
                >

                  {item.symbol}

                </div>

                {isSelected ? (
                  <CheckCircle
                    size={23}
                    className="text-sky-500"
                  />
                ) : (
                  <div className="h-5 w-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                )}

              </div>

              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h4>

              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {item.description}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-700">

                <span className="text-xs text-slate-400">
                  Freezing point of water
                </span>

                <p className="mt-1 text-lg font-bold text-slate-700 dark:text-slate-200">

                  {item.value === "C"
                    ? "0°C"
                    : "32°F"}

                </p>

              </div>

            </motion.button>
          );
        })}

      </div>

      {/* Temperature Preview */}
      <div className="mt-6 overflow-hidden rounded-[24px] bg-linear-to-br from-sky-500 to-blue-700 p-5 text-white sm:p-6">

        <div className="flex flex-wrap items-center justify-between gap-5">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">

              <CloudSun
                size={32}
                strokeWidth={1.6}
              />

            </div>

            <div>

              <h4 className="text-sm font-bold sm:text-base">
                Temperature Preview
              </h4>

              <p className="mt-1 text-xs text-white/75">
                Example weather reading
              </p>

            </div>

          </div>

          <motion.div
            key={unit}
            initial={{
              opacity: 0,
              y: 8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            aria-live="polite"
            className="text-4xl font-extrabold sm:text-5xl"
          >

            {formatTemperature(
              sampleTemperature,
              unit
            )}

            {unit}

          </motion.div>

        </div>

        {/* Conversion Information */}
        <div className="mt-5 flex items-center justify-center gap-3 rounded-xl bg-white/10 p-3 text-sm font-semibold">

          <span>28°C</span>

          <ArrowLeftRight size={18} />

          <span>82.4°F</span>

        </div>

      </div>

      {/* Current Unit Status */}
      <div
        aria-live="polite"
        className="mt-5 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400"
      >

        <CheckCircle
          size={16}
          className="shrink-0 text-emerald-500"
        />

        Your current temperature unit is{" "}

        <span className="font-semibold text-sky-500">

          {unit === "C"
            ? "Celsius (°C)"
            : "Fahrenheit (°F)"}

        </span>

      </div>

      {/* Helpful Information */}
      <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-400">

        <Info
          size={16}
          className="mt-0.5 shrink-0 text-sky-500"
        />

        Your temperature preference applies to
        weather forecasts, charts, city
        comparisons and favorite locations
        throughout SkyCast.

      </div>

    </motion.section>
  );
}