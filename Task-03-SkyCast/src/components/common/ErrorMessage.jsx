import {
  CloudOff,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { motion } from "framer-motion";

export default function ErrorMessage({
  message = "Unable to retrieve weather information.",
  onRetry,
}) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="flex min-h-100 flex-col items-center justify-center rounded-[32px] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >

      {/* Error Icon */}
      <div className="relative mb-7 flex h-28 w-28 items-center justify-center">

        <div className="absolute inset-0 rounded-full bg-red-500/10 blur-2xl" />

        <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
          <CloudOff
            size={48}
            strokeWidth={1.5}
          />
        </div>

      </div>

      {/* Error Details */}
      <div role="alert">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Something went wrong
        </h2>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {message}
        </p>
      </div>

      {/* Retry Button */}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-7 flex items-center gap-2 rounded-xl bg-linear-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:scale-105 hover:shadow-xl active:scale-95"
        >
          <RefreshCw size={18} />

          Try Again
        </button>
      )}

      {/* Helpful Information */}
      <div className="mt-6 flex max-w-sm items-start gap-2 rounded-xl bg-slate-50 px-4 py-3 text-left dark:bg-slate-800/60">
        <AlertCircle
          size={17}
          className="mt-0.5 shrink-0 text-slate-400"
        />

        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Check your internet connection or try
          searching for another city.
        </p>
      </div>

    </motion.section>
  );
}