import {
  Heart,
  MapPin,
  Globe,
  CloudSun,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

export default function FavoritesEmptyState() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative isolate overflow-hidden rounded-[32px] border border-slate-200 bg-white px-5 py-14 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:px-10 sm:py-20"
    >

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-500/5 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-rose-500/5 blur-3xl"
      />

      {/* Animated Illustration */}
      <div
        aria-hidden="true"
        className="relative mx-auto mb-8 flex h-44 w-44 items-center justify-center"
      >

        <div className="absolute inset-0 rounded-full border border-dashed border-sky-200 dark:border-sky-500/20" />

        <div className="absolute inset-5 rounded-full bg-rose-500/5" />

        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative flex h-24 w-24 items-center justify-center rounded-[30px] bg-linear-to-br from-rose-400 to-pink-600 text-white shadow-xl shadow-rose-500/25"
        >

          <Heart
            size={48}
            strokeWidth={1.7}
            className="fill-white/20"
          />

        </motion.div>

        {/* Floating Location Icon */}
        <motion.div
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-2 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white text-sky-500 shadow-lg dark:border-slate-700 dark:bg-slate-800"
        >

          <MapPin size={23} />

        </motion.div>

        {/* Floating Weather Icon */}
        <motion.div
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-2 bottom-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-100 bg-white text-amber-500 shadow-lg dark:border-slate-700 dark:bg-slate-800"
        >

          <CloudSun size={26} />

        </motion.div>

        <Sparkles
          size={22}
          className="absolute right-3 top-1 text-violet-400"
        />

      </div>

      {/* Empty State Content */}
      <div className="relative mx-auto max-w-lg">

        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-500">

          <Heart size={14} />

          YOUR PERSONAL WEATHER COLLECTION

        </span>

        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          No Favorite Cities Yet
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          Save the places that matter to you.
          Add your hometown, dream destinations,
          or favorite travel locations to quickly
          access their weather information.
        </p>

        {/* Explore Button */}
        <Link
          to="/explore"
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
        >

          <Globe size={19} />

          Explore Cities

          <ArrowRight size={18} />

        </Link>

        {/* Helpful Tip */}
        <div className="mx-auto mt-8 flex max-w-sm items-center justify-center gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">

          <Heart
            size={17}
            className="shrink-0 text-rose-500"
          />

          Tap the heart icon on any city to
          add it to your favorites.

        </div>

      </div>

    </motion.section>
  );
}