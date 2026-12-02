import {
  Palette,
  Sun,
  Moon,
  CloudSun,
  CheckCircle,
} from "lucide-react";

import { motion } from "framer-motion";

import useWeatherContext from "../../hooks/useWeatherContext";

const THEMES = [
  {
    value: "light",
    title: "Light Mode",
    description: "Bright, clean and refreshing",
    icon: Sun,
  },
  {
    value: "dark",
    title: "Dark Mode",
    description: "Comfortable and easy on the eyes",
    icon: Moon,
  },
];

// Theme Preview
function ThemePreview({ theme }) {
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-2xl border p-3 sm:p-4 ${
        isDark
          ? "border-slate-700 bg-slate-950"
          : "border-slate-200 bg-slate-50"
      }`}
    >

      {/* Preview Navbar */}
      <div
        className={`mb-3 flex items-center justify-between rounded-lg p-2 ${
          isDark
            ? "bg-slate-800"
            : "bg-white"
        }`}
      >

        <div className="flex items-center gap-2">

          <CloudSun
            size={19}
            className="text-sky-500"
          />

          <div
            className={`h-2 w-12 rounded-full ${
              isDark
                ? "bg-slate-600"
                : "bg-slate-300"
            }`}
          />

        </div>

        {isDark ? (
          <Moon
            size={15}
            className="text-slate-400"
          />
        ) : (
          <Sun
            size={15}
            className="text-amber-500"
          />
        )}

      </div>

      {/* Preview Weather Card */}
      <div
        className={`flex items-center justify-between rounded-xl p-3 sm:p-4 ${
          isDark
            ? "bg-linear-to-br from-blue-950 to-indigo-800"
            : "bg-linear-to-br from-sky-400 to-blue-600"
        }`}
      >

        <div>

          <div className="mb-2 h-1.5 w-12 rounded-full bg-white/50" />

          <span className="text-xl font-extrabold text-white sm:text-3xl">
            28°
          </span>

          <div className="mt-2 h-1.5 w-10 rounded-full bg-white/40" />

        </div>

        <CloudSun
          size={36}
          strokeWidth={1.5}
          className="text-white"
        />

      </div>

      {/* Preview Highlight Cards */}
      <div className="mt-3 grid grid-cols-3 gap-2">

        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className={`rounded-lg p-2 ${
              isDark
                ? "bg-slate-800"
                : "bg-white"
            }`}
          >

            <div className="mb-2 h-3 w-3 rounded-full bg-sky-500/30" />

            <div
              className={`mb-1.5 h-1.5 w-full rounded-full ${
                isDark
                  ? "bg-slate-600"
                  : "bg-slate-200"
              }`}
            />

            <div
              className={`h-1.5 w-1/2 rounded-full ${
                isDark
                  ? "bg-slate-700"
                  : "bg-slate-100"
              }`}
            />

          </div>
        ))}

      </div>

    </div>
  );
}

export default function AppearanceSettings() {
  const {
    theme,
    changeTheme,
  } = useWeatherContext();

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
    >

      {/* Section Header */}
      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">

          <Palette
            size={26}
            strokeWidth={1.8}
          />

        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            Appearance
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Choose your preferred application theme.
          </p>

        </div>

      </div>

      {/* Theme Selection */}
      <div
        role="group"
        aria-label="Application theme"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >

        {THEMES.map((item) => {
          const Icon = item.icon;

          const isSelected =
            theme === item.value;

          return (
            <motion.button
              key={item.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                changeTheme(item.value)
              }
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className={`rounded-[22px] border-2 p-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 sm:p-4 ${
                isSelected
                  ? "border-sky-500 bg-sky-50/50 shadow-sm shadow-sky-500/10 dark:bg-sky-500/5"
                  : "border-slate-200 hover:border-sky-300 dark:border-slate-700 dark:hover:border-sky-500/50"
              }`}
            >

              {/* Theme Preview */}
              <ThemePreview
                theme={item.value}
              />

              {/* Theme Details */}
              <div className="mt-4 flex items-center gap-3">

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    item.value === "light"
                      ? "bg-amber-500/10 text-amber-500"
                      : "bg-indigo-500/10 text-indigo-500"
                  }`}
                >

                  <Icon size={21} />

                </div>

                <div className="min-w-0 flex-1">

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>

                </div>

                {isSelected ? (
                  <CheckCircle
                    size={21}
                    className="shrink-0 text-sky-500"
                  />
                ) : (
                  <div className="h-5 w-5 shrink-0 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                )}

              </div>

            </motion.button>
          );
        })}

      </div>

      {/* Current Theme Status */}
      <div
        aria-live="polite"
        className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400"
      >

        <CheckCircle
          size={16}
          className="shrink-0 text-emerald-500"
        />

        Your current theme is{" "}

        <span className="font-semibold text-sky-500">
          {theme === "dark"
            ? "Dark Mode"
            : "Light Mode"}
        </span>

      </div>

    </motion.section>
  );
}