import {
  MapPin,
  Globe,
  Navigation,
  CheckCircle,
  Info,
  Clock,
} from "lucide-react";

import { motion } from "framer-motion";

import SearchBar from "../weather/SearchBar";

import useWeatherContext from "../../hooks/useWeatherContext";

export default function LocationSettings() {
  const {
    defaultCity,
    selectedCity,
    changeDefaultCity,
    selectDefaultCity,
  } = useWeatherContext();

  const isDefaultSelected =
    defaultCity?.latitude === selectedCity?.latitude &&
    defaultCity?.longitude === selectedCity?.longitude;

  function handleSelectCity(city) {
    changeDefaultCity(city);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
    >

      {/* Section Header */}
      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

          <MapPin
            size={26}
            strokeWidth={1.8}
          />

        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            Default Location
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Choose your preferred weather location.
          </p>

        </div>

      </div>

      {/* Current Default Location */}
      <div className="relative overflow-hidden rounded-[24px] bg-linear-to-br from-sky-500 to-blue-700 p-5 text-white sm:p-6">

        <Globe
          size={160}
          strokeWidth={0.7}
          className="pointer-events-none absolute -bottom-12 -right-10 text-white/10"
          aria-hidden="true"
        />

        <div className="relative">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">

            <CheckCircle size={15} />

            DEFAULT LOCATION

          </div>

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">

              <MapPin
                size={34}
                strokeWidth={1.6}
              />

            </div>

            <div className="min-w-0">

              <h4 className="wrap-break-word text-2xl font-extrabold sm:text-3xl">
                {defaultCity?.name || "Not selected"}
              </h4>

              <p className="mt-1 text-sm text-white/80">
                {[
                  defaultCity?.admin1,
                  defaultCity?.country,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>

            </div>

          </div>

          {/* Location Information */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

            <div className="rounded-xl bg-white/10 p-3">

              <div className="mb-2 flex items-center gap-2 text-xs text-white/70">

                <Navigation size={15} />

                Coordinates

              </div>

              <p className="text-sm font-semibold">

                {Number.isFinite(defaultCity?.latitude)
                  ? defaultCity.latitude.toFixed(2)
                  : "--"}

                °,{" "}

                {Number.isFinite(defaultCity?.longitude)
                  ? defaultCity.longitude.toFixed(2)
                  : "--"}

                °

              </p>

            </div>

            <div className="rounded-xl bg-white/10 p-3">

              <div className="mb-2 flex items-center gap-2 text-xs text-white/70">

                <Clock size={15} />

                Time Zone

              </div>

              <p className="wrap-break-word text-sm font-semibold">

                {defaultCity?.timezone ||
                  "Unavailable"}

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Change Default Location */}
      <div className="mt-6">

        <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">

          <Globe
            size={17}
            className="text-sky-500"
          />

          Change Default Location

        </label>

        <SearchBar
          onSelectCity={handleSelectCity}
        />

        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Search for any city worldwide and select
          it to save it as your default location.
        </p>

      </div>

      {/* Currently Selected Location */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">

            <Navigation size={20} />

          </div>

          <div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Currently Viewing
            </p>

            <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">

              {selectedCity?.name || "No city selected"}

              {selectedCity?.country
                ? `, ${selectedCity.country}`
                : ""}

            </h4>

          </div>

        </div>

        <button
          type="button"
          onClick={selectDefaultCity}
          disabled={isDefaultSelected}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
        >

          {isDefaultSelected ? (
            <CheckCircle size={16} />
          ) : (
            <Navigation size={16} />
          )}

          {isDefaultSelected
            ? "Default Selected"
            : "Use Default"}

        </button>

      </div>

      {/* Saved Status */}
      <div
        role="status"
        className="mt-5 flex flex-wrap items-center gap-2 rounded-xl bg-emerald-500/5 p-3 text-xs text-slate-500 dark:text-slate-400"
      >

        <CheckCircle
          size={16}
          className="shrink-0 text-emerald-500"
        />

        Default location saved:

        <span className="font-semibold text-emerald-500">
          {defaultCity?.name}
        </span>

      </div>

      {/* Helpful Information */}
      <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-400">

        <Info
          size={16}
          className="mt-0.5 shrink-0 text-sky-500"
        />

        Your default location is used when no
        previously selected city is available.
        SkyCast remembers your last viewed city.
        Select Use Default to return to your
        preferred location.

      </div>

    </motion.section>
  );
}