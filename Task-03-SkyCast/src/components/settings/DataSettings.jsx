import { useState } from "react";

import {
  Database,
  History,
  Heart,
  Trash2,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

import { motion } from "framer-motion";

import useWeatherContext from "../../hooks/useWeatherContext";

export default function DataSettings() {
  const {
    recentCities,
    favoriteCities,
    clearRecentCities,
    clearFavorites,
  } = useWeatherContext();

  const [notification, setNotification] =
    useState("");

  // Clear Recent Searches
  function handleClearRecent() {
    const confirmed = window.confirm(
      "Are you sure you want to clear all recent searches?"
    );

    if (!confirmed) return;

    clearRecentCities();

    setNotification(
      "Recent searches cleared successfully."
    );
  }

  // Clear Favorite Locations
  function handleClearFavorites() {
    const confirmed = window.confirm(
      "Are you sure you want to remove all favorite locations?"
    );

    if (!confirmed) return;

    clearFavorites();

    setNotification(
      "Favorite locations cleared successfully."
    );
  }

  const dataItems = [
    {
      title: "Recent Searches",
      description:
        "Your recently searched weather locations.",
      count: recentCities.length,
      icon: History,
      color: "text-sky-500",
      background: "bg-sky-500/10",
      onClear: handleClearRecent,
    },
    {
      title: "Favorite Locations",
      description:
        "Cities saved to your personal weather collection.",
      count: favoriteCities.length,
      icon: Heart,
      color: "text-rose-500",
      background: "bg-rose-500/10",
      onClear: handleClearFavorites,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
    >

      {/* Section Header */}
      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">

          <Database
            size={26}
            strokeWidth={1.8}
          />

        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            Data Management
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage your locally stored application data.
          </p>

        </div>

      </div>

      {/* Storage Overview */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4">

        {dataItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-[22px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50 sm:p-5"
            >

              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${item.background} ${item.color}`}
              >

                <Icon size={22} />

              </div>

              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                {item.title}
              </p>

              <h4
                className={`mt-2 text-3xl font-extrabold ${item.color}`}
              >
                {item.count}
              </h4>

              <p className="mt-1 text-xs text-slate-400">
                Saved locations
              </p>

            </div>
          );
        })}

      </div>

      {/* Data Management Actions */}
      <div className="space-y-4">

        {dataItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 dark:border-slate-700"
            >

              <div className="flex min-w-0 flex-1 items-center gap-3">

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.background} ${item.color}`}
                >

                  <Icon size={21} />

                </div>

                <div className="min-w-0">

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>

                </div>

              </div>

              <button
                type="button"
                onClick={item.onClear}
                disabled={item.count === 0}
                aria-label={`Clear ${item.title}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-500 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-500/20 dark:bg-rose-500/10 dark:hover:bg-rose-500/20"
              >

                <Trash2 size={16} />

                Clear

              </button>

            </div>
          );
        })}

      </div>

      {/* Success Notification */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4"
        >

          <div className="flex items-center gap-2">

            <CheckCircle
              size={18}
              className="shrink-0 text-emerald-500"
            />

            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {notification}
            </p>

          </div>

          <button
            type="button"
            onClick={() => setNotification("")}
            className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Dismiss
          </button>

        </motion.div>
      )}

      {/* Privacy Information */}
      <div className="mt-6 rounded-[22px] border border-emerald-500/15 bg-emerald-500/5 p-5">

        <div className="flex items-start gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">

            <ShieldCheck size={24} />

          </div>

          <div>

            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Your Data Stays on Your Device
            </h4>

            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              SkyCast stores your preferences,
              recent searches and favorite
              locations using your browser's
              localStorage. No account or
              external database is required.
            </p>

            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              City searches and location
              coordinates are sent to Open-Meteo
              to retrieve weather information.
            </p>

          </div>

        </div>

      </div>

    </motion.section>
  );
}