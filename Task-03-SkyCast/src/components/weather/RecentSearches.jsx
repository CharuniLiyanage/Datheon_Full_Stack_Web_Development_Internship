import {
  History,
  MapPin,
  X,
  Trash2,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

export default function RecentSearches({
  cities = [],
  selectedCity,
  onSelectCity,
  onRemoveCity,
  onClearAll,
}) {
  if (cities.length === 0) {
    return null;
  }

  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">

      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between gap-3">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">
            <History size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Recent Searches
            </h2>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Quickly revisit your recent cities.
            </p>
          </div>
        </div>

        {/* Clear All Button */}
        <button
          type="button"
          onClick={onClearAll}
          aria-label="Clear all recent searches"
          className="flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10"
        >
          <Trash2 size={16} />

          <span className="hidden sm:inline">
            Clear All
          </span>
        </button>

      </div>

      {/* Recent City Cards */}
      <div className="flex flex-wrap gap-3">

        <AnimatePresence initial={false}>
          {cities.map((city) => {
            const isSelected =
              selectedCity?.latitude === city.latitude &&
              selectedCity?.longitude === city.longitude;

            return (
              <motion.div
                key={`${city.latitude}-${city.longitude}`}
                layout
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                }}
                transition={{
                  duration: 0.2,
                }}
                className={`group flex max-w-full items-center gap-1 rounded-2xl border p-1.5 transition-all ${
                  isSelected
                    ? "border-sky-400 bg-sky-50 dark:border-sky-500/50 dark:bg-sky-500/10"
                    : "border-slate-200 bg-slate-50 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800/60"
                }`}
              >

                {/* Select City */}
                <button
                  type="button"
                  onClick={() => onSelectCity(city)}
                  aria-pressed={isSelected}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-2 text-left"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-sky-500 text-white"
                        : "bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"
                    }`}
                  >
                    <MapPin size={18} />
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-semibold ${
                        isSelected
                          ? "text-sky-600 dark:text-sky-400"
                          : "text-slate-800 dark:text-white"
                      }`}
                    >
                      {city.name}
                    </p>

                    <p className="max-w-36 truncate text-xs text-slate-500 dark:text-slate-400">
                      {city.country}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-slate-400 transition group-hover:text-sky-500"
                  />
                </button>

                {/* Remove City */}
                <button
                  type="button"
                  onClick={() => onRemoveCity(city)}
                  aria-label={`Remove ${city.name} from recent searches`}
                  title="Remove city"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-500/10"
                >
                  <X size={15} />
                </button>

              </motion.div>
            );
          })}
        </AnimatePresence>

      </div>
    </section>
  );
}