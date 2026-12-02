import {
  CloudSun,
  LoaderCircle,
} from "lucide-react";

import { motion } from "framer-motion";

export default function LoadingSpinner({
  message = "Fetching weather information...",
}) {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-100 flex-col items-center justify-center rounded-[32px] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Animated Weather Icon */}
      <div className="relative mb-8 flex h-32 w-32 items-center justify-center">

        <div className="absolute inset-0 rounded-full bg-sky-500/10 blur-2xl" />

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative flex h-24 w-24 items-center justify-center rounded-[28px] bg-linear-to-br from-sky-400 to-blue-600 text-white shadow-xl shadow-sky-500/20"
        >
          <CloudSun
            size={52}
            strokeWidth={1.5}
          />
        </motion.div>

      </div>

      {/* Loading Title */}
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        Gathering the skies
      </h2>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {message}
      </p>

      {/* Loading Indicator */}
      <div className="mt-6 flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-medium text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
        <LoaderCircle
          size={18}
          className="animate-spin"
          aria-hidden="true"
        />

        Loading weather
      </div>

      {/* Animated Loading Dots */}
      <div
        aria-hidden="true"
        className="mt-6 flex items-center gap-2"
      >
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            animate={{
              opacity: [0.3, 1, 0.3],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: index * 0.2,
            }}
            className="h-2 w-2 rounded-full bg-sky-500"
          />
        ))}
      </div>
    </section>
  );
}