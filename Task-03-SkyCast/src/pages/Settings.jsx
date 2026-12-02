import {
  Settings as SettingsIcon,
  Sparkles,
  CloudSun,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

// Settings Components
import AppearanceSettings from "../components/settings/AppearanceSettings";
import TemperatureSettings from "../components/settings/TemperatureSettings";
import LocationSettings from "../components/settings/LocationSettings";
import DataSettings from "../components/settings/DataSettings";
import ResetSettings from "../components/settings/ResetSettings";

export default function Settings() {
  return (
    <main className="mx-auto w-full max-w-400 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

      {/* Page Header */}
      <section className="mb-8">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400">

          <SettingsIcon size={15} />

          PERSONALIZE YOUR EXPERIENCE

        </div>

        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">

          Application{" "}

          <span className="bg-linear-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
            Settings.
          </span>

        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          Make SkyCast work the way you want.
          Customize your appearance, temperature
          units, preferred locations and saved
          application data.
        </p>

      </section>

      {/* Automatic Save Information */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-7 flex items-center gap-4 rounded-[24px] border border-sky-200 bg-sky-50 p-4 dark:border-sky-500/15 dark:bg-sky-500/5 sm:p-5"
      >

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

          <CheckCircle
            size={25}
            strokeWidth={1.8}
          />

        </div>

        <div>

          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Your Preferences, Automatically Saved
          </h3>

          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
            Changes are applied instantly and saved
            in your browser. No save button required.
          </p>

        </div>

      </motion.div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">

        {/* Left Column */}
        <div className="min-w-0 space-y-6">

          <AppearanceSettings />

          <TemperatureSettings />

          <LocationSettings />

        </div>

        {/* Right Column */}
        <div className="min-w-0 space-y-6">

          <DataSettings />

          <ResetSettings />

          {/* Application Information */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
          >

            {/* Section Header */}
            <div className="mb-6 flex items-center gap-4">

              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

                <CloudSun
                  size={27}
                  strokeWidth={1.8}
                />

              </div>

              <div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                  Application Information
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Learn more about your weather companion.
                </p>

              </div>

            </div>

            {/* Application Branding */}
            <div className="relative overflow-hidden rounded-[24px] bg-linear-to-br from-sky-500 to-blue-700 p-5 text-white sm:p-6">

              <CloudSun
                size={150}
                strokeWidth={0.7}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-8 text-white/10"
              />

              <div className="relative">

                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">

                  <CloudSun
                    size={33}
                    strokeWidth={1.7}
                  />

                </div>

                <h4 className="text-3xl font-extrabold">
                  SkyCast
                </h4>

                <p className="mt-2 text-sm text-white/80">
                  Your world. Your weather.
                </p>

                <div className="mt-4 inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">

                  Version 1.0.0

                </div>

              </div>

            </div>

            {/* Application Details */}
            <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">

              {[
                {
                  label: "Application",
                  value: "SkyCast",
                },
                {
                  label: "Version",
                  value: "1.0.0",
                },
                {
                  label: "Weather Provider",
                  value: "Open-Meteo",
                },
                {
                  label: "Data Storage",
                  value: "Browser LocalStorage",
                },
                {
                  label: "Application Type",
                  value: "Web Application",
                },
                {
                  label: "Developer",
                  value: "Charuni Hansika",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-2 py-4"
                >

                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>

                  <span className="text-right text-sm font-semibold text-slate-900 dark:text-white">
                    {item.value}
                  </span>

                </div>
              ))}

            </div>

            {/* Application Links */}
            <div className="mt-5">

            <Link
                to="/about"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
            >

                <CloudSun size={18} />

                About SkyCast

            </Link>

            </div>

            {/* Privacy Information */}
            <div className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate-400">

              <ShieldCheck
                size={17}
                className="mt-0.5 shrink-0 text-emerald-500"
              />

              SkyCast does not require an account.
              Preferences are stored locally, while
              weather information is retrieved from
              Open-Meteo.

            </div>

          </motion.section>

        </div>

      </div>

      {/* Bottom Information Banner */}
      <section className="mt-8 flex flex-col items-start gap-4 rounded-3xl border border-sky-200/70 bg-linear-to-r from-sky-50 to-blue-50 p-5 dark:border-sky-500/10 dark:from-sky-500/5 dark:to-blue-500/10 sm:flex-row sm:items-center sm:p-6">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

          <Sparkles
            size={28}
            strokeWidth={1.7}
          />

        </div>

        <div>

          <h3 className="font-bold text-slate-900 dark:text-white">
            A Weather Experience Made for You.
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Personalize SkyCast to match your
            lifestyle. Your preferences will be
            remembered whenever you return using
            the same browser.
          </p>

        </div>

      </section>

    </main>
  );
}