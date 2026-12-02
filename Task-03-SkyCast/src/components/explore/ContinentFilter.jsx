import { Globe } from "lucide-react";

import { motion } from "framer-motion";

import {
  CONTINENTS,
  POPULAR_CITIES,
} from "../../data/popularCities";

const CONTINENT_ICONS = {
  All: "🌐",
  Asia: "🌏",
  Europe: "🌍",
  "North America": "🌎",
  "South America": "🌎",
  Africa: "🌍",
  Oceania: "🌏",
};

export default function ContinentFilter({
  selectedContinent = "All",
  onChange,
}) {
  function getCityCount(continent) {
    if (continent === "All") {
      return POPULAR_CITIES.length;
    }

    return POPULAR_CITIES.filter(
      (city) => city.continent === continent
    ).length;
  }

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">

      {/* Section Header */}
      <div className="mb-5 flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
          <Globe
            size={23}
            strokeWidth={1.8}
          />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Explore by Continent
          </h3>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Discover weather across different regions
          </p>
        </div>

      </div>

      {/* Continent Filters */}
      <div
        role="group"
        aria-label="Filter cities by continent"
        className="flex flex-wrap items-center gap-2 sm:gap-3"
      >

        {CONTINENTS.map((continent) => {
          const isActive =
            selectedContinent === continent;

          const count =
            getCityCount(continent);

          return (
            <motion.button
              key={continent}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                onChange(continent)
              }
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                isActive
                  ? "border-sky-500 bg-linear-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:bg-sky-500/10 dark:hover:text-sky-400"
              }`}
            >

              <span
                aria-hidden="true"
                className="text-base"
              >
                {CONTINENT_ICONS[continent]}
              </span>

              <span>
                {continent === "All"
                  ? "All Cities"
                  : continent}
              </span>

              <span
                className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400"
                }`}
              >
                {count}
              </span>

            </motion.button>
          );
        })}

      </div>

      {/* Filter Information */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">

        <p
          aria-live="polite"
          className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm"
        >
          Showing{" "}
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {getCityCount(selectedContinent)}
          </span>{" "}
          popular cities

          {selectedContinent !== "All" && (
            <>
              {" "}in{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {selectedContinent}
              </span>
            </>
          )}
        </p>

        {selectedContinent !== "All" && (
          <button
            type="button"
            onClick={() => onChange("All")}
            className="text-xs font-semibold text-sky-500 transition hover:text-sky-700 dark:hover:text-sky-300"
          >
            Clear filter
          </button>
        )}

      </div>

    </section>
  );
}