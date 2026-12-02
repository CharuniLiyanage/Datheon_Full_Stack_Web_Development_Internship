import {
  ExternalLink,
  Heart,
  Globe,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">

      <div className="mx-auto max-w-400 px-4 py-10 sm:px-6 lg:px-8">

        <div className="grid gap-8 md:grid-cols-3">

          {/* SkyCast Branding */}
          <div>
            <div className="flex items-center gap-3">

              <img
                src={`${import.meta.env.BASE_URL}skycast.svg`}
                alt=""
                className="h-12 w-12 shrink-0 object-contain"
              />

              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Sky<span className="text-sky-500">Cast</span>
              </h2>

            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Your sky. Your forecast. Anywhere.
              Explore weather conditions and forecasts
              for cities around the world.
            </p>
          </div>

          {/* Weather Data Provider */}
          <div>
            <h3 className="mb-4 font-bold text-slate-900 dark:text-white">
              Weather Data
            </h3>

            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-sky-500 transition hover:text-sky-600"
            >
              <Globe size={17} />
              Powered by Open-Meteo
              <ExternalLink size={13} />
            </a>

            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Weather information is provided by
              Open-Meteo. Forecasts may change
              depending on atmospheric conditions.
            </p>
          </div>

          {/* Project Information */}
          <div>
            <h3 className="mb-4 font-bold text-slate-900 dark:text-white">
              About the Project
            </h3>

            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Developed as Task 03 of the Datheon
              Full Stack Web Development Internship.
            </p>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-center dark:border-slate-800 sm:flex-row sm:text-left">

          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} SkyCast.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            Designed & Developed with

            <Heart
              size={14}
              className="fill-red-500 text-red-500"
            />

            by

            <a
              href="https://charuniliyanage.github.io/charuni-portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-500 transition hover:underline"
            >
              Charuni Hansika
            </a>
          </div>

        </div>

      </div>

    </footer>
  );
}