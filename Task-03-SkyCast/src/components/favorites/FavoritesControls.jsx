import {
  Heart,
  ArrowDownUp,
  RefreshCw,
  Trash2,
  Clock,
  ChevronDown,
} from "lucide-react";

import { motion } from "framer-motion";

const SORT_OPTIONS = [
  {
    value: "recent",
    label: "Recently Added",
  },
  {
    value: "name-asc",
    label: "City Name (A–Z)",
  },
  {
    value: "name-desc",
    label: "City Name (Z–A)",
  },
  {
    value: "temperature-high",
    label: "Temperature (Highest)",
  },
  {
    value: "temperature-low",
    label: "Temperature (Lowest)",
  },
];

export default function FavoritesControls({
  count = 0,
  sortBy = "recent",
  onSortChange,
  onRefresh,
  onClearAll,
  loading = false,
  lastUpdated,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >

      {/* Main Controls */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

        {/* Favorite Count */}
        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">

            <Heart
              size={24}
              strokeWidth={1.8}
            />

          </div>

          <div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Saved Locations
            </h3>

            <p
              aria-live="polite"
              className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm"
            >
              {count} favorite{" "}
              {count === 1 ? "city" : "cities"}
            </p>

          </div>

        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap items-center gap-3">

          {/* Sorting */}
          <div className="relative flex min-w-0 items-center">

            <ArrowDownUp
              size={17}
              className="pointer-events-none absolute left-3 text-sky-500"
            />

            <select
              value={sortBy}
              onChange={(event) =>
                onSortChange(event.target.value)
              }
              aria-label="Sort favorite cities"
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-xs font-semibold text-slate-600 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:text-sm"
            >

              {SORT_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}

            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 text-slate-400"
            />

          </div>

          {/* Refresh Button */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading || count === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-600 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-sky-500/10 sm:text-sm"
          >

            <RefreshCw
              size={17}
              className={
                loading ? "animate-spin" : ""
              }
            />

            {loading ? "Refreshing..." : "Refresh"}

          </button>

          {/* Clear All Button */}
          <button
            type="button"
            onClick={onClearAll}
            disabled={count === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-500 transition hover:border-rose-300 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-500/20 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 sm:text-sm"
          >

            <Trash2 size={17} />

            Clear All

          </button>

        </div>

      </div>

      {/* Last Updated Information */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">

        <div className="flex items-center gap-2 text-xs text-slate-400">

          <Clock size={15} />

          {loading
            ? "Updating weather information..."
            : lastUpdated
              ? `Last fetched: ${new Date(
                  lastUpdated
                ).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "Weather update time unavailable"}

        </div>

        <span className="text-xs text-slate-400">
          Favorites saved on this device
        </span>

      </div>

    </motion.section>
  );
}