import { useState } from "react";

import {
  RotateCcw,
  Sun,
  Thermometer,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

import { motion } from "framer-motion";

import useWeatherContext from "../../hooks/useWeatherContext";

const DEFAULT_SETTINGS = [
  {
    title: "Appearance",
    value: "Light Mode",
    icon: Sun,
    color: "text-amber-500",
    background: "bg-amber-500/10",
  },
  {
    title: "Temperature Unit",
    value: "Celsius (°C)",
    icon: Thermometer,
    color: "text-orange-500",
    background: "bg-orange-500/10",
  },
  {
    title: "Default Location",
    value: "Colombo, Sri Lanka",
    icon: MapPin,
    color: "text-sky-500",
    background: "bg-sky-500/10",
  },
];

export default function ResetSettings() {
  const { resetPreferences } =
    useWeatherContext();

  const [notification, setNotification] =
    useState("");

  function handleReset() {
    const confirmed = window.confirm(
      "Are you sure you want to restore all default preferences? Your favorite locations and recent searches will not be deleted."
    );

    if (!confirmed) return;

    resetPreferences();

    setNotification(
      "Application preferences restored successfully."
    );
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

        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">

          <RotateCcw
            size={26}
            strokeWidth={1.8}
          />

        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            Reset Preferences
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Restore the original application settings.
          </p>

        </div>

      </div>

      {/* Default Settings Overview */}
      <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50 sm:p-5">

        <h4 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">
          Default Configuration
        </h4>

        <div className="space-y-3">

          {DEFAULT_SETTINGS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-xl bg-white p-3 dark:bg-slate-900"
              >

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.background} ${item.color}`}
                >

                  <Icon size={21} />

                </div>

                <div className="min-w-0 flex-1">

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.title}
                  </p>

                  <h5 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </h5>

                </div>

              </div>
            );
          })}

        </div>

      </div>

      {/* Data Protection Information */}
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-4">

        <ShieldCheck
          size={23}
          className="shrink-0 text-emerald-500"
        />

        <div>

          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Your Saved Locations Are Safe
          </h4>

          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Resetting preferences will not delete
            your favorite locations or recent
            searches.
          </p>

        </div>

      </div>

      {/* Reset Warning */}
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">

        <AlertTriangle
          size={21}
          className="shrink-0 text-amber-500"
        />

        <div>

          <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            Before You Reset
          </h4>

          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Your theme, temperature unit and
            default location will return to their
            original values. The currently viewed
            city will also change to Colombo.
          </p>

        </div>

      </div>

      {/* Reset Button */}
      <motion.button
        type="button"
        onClick={handleReset}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/15 transition hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 sm:w-auto"
      >

        <RotateCcw size={18} />

        Restore Default Preferences

      </motion.button>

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

    </motion.section>
  );
}