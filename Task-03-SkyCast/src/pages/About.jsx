import {
  CloudSun,
  Globe,
  CalendarDays,
  Heart,
  Moon,
  ChartNoAxesCombined,
  ShieldCheck,
  Smartphone,
  Search,
  Layers,
  ExternalLink,
  ArrowRight,
  Sparkles,
  GraduationCap,
  UserRound,
  Wind,
  CloudRain,
  Sun,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const FEATURES = [
  {
    title: "Worldwide Weather",
    description:
      "Search cities around the world and discover their current weather conditions.",
    icon: Globe,
    color: "text-sky-500",
    background: "bg-sky-500/10",
  },
  {
    title: "5-Day Forecast",
    description:
      "Plan ahead with daily weather predictions, temperatures and precipitation chances.",
    icon: CalendarDays,
    color: "text-indigo-500",
    background: "bg-indigo-500/10",
  },
  {
    title: "Weather Insights",
    description:
      "Explore humidity, wind speed, atmospheric pressure, UV index and more.",
    icon: ChartNoAxesCombined,
    color: "text-emerald-500",
    background: "bg-emerald-500/10",
  },
  {
    title: "Explore & Compare",
    description:
      "Discover popular cities across six continents and compare their weather conditions.",
    icon: Search,
    color: "text-violet-500",
    background: "bg-violet-500/10",
  },
  {
    title: "Favorite Locations",
    description:
      "Save your favorite cities and conveniently access their weather information.",
    icon: Heart,
    color: "text-rose-500",
    background: "bg-rose-500/10",
  },
  {
    title: "Personalized Experience",
    description:
      "Customize your theme, temperature units and preferred weather location.",
    icon: Moon,
    color: "text-amber-500",
    background: "bg-amber-500/10",
  },
  {
    title: "Responsive Design",
    description:
      "Enjoy a consistent weather experience on mobile phones, tablets and desktops.",
    icon: Smartphone,
    color: "text-cyan-500",
    background: "bg-cyan-500/10",
  },
  {
    title: "Privacy Friendly",
    description:
      "No account required. Your preferences and saved locations stay in your browser.",
    icon: ShieldCheck,
    color: "text-green-500",
    background: "bg-green-500/10",
  },
];

const TECHNOLOGIES = [
  {
    name: "React",
    description: "User Interface",
    color: "text-cyan-500",
    background: "bg-cyan-500/10",
  },
  {
    name: "Vite",
    description: "Development & Build",
    color: "text-violet-500",
    background: "bg-violet-500/10",
  },
  {
    name: "Tailwind CSS",
    description: "Responsive Styling",
    color: "text-sky-500",
    background: "bg-sky-500/10",
  },
  {
    name: "Framer Motion",
    description: "UI Animations",
    color: "text-pink-500",
    background: "bg-pink-500/10",
  },
  {
    name: "Open-Meteo",
    description: "Weather Data",
    color: "text-blue-500",
    background: "bg-blue-500/10",
  },
  {
    name: "Recharts",
    description: "Data Visualization",
    color: "text-emerald-500",
    background: "bg-emerald-500/10",
  },
  {
    name: "React Router",
    description: "Page Navigation",
    color: "text-rose-500",
    background: "bg-rose-500/10",
  },
  {
    name: "LocalStorage",
    description: "Local Preferences",
    color: "text-amber-500",
    background: "bg-amber-500/10",
  },
];

const CARD_CLASS =
  "rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7";

export default function About() {
  return (
    <main className="mx-auto w-full max-w-400 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

      {/* Page Header */}
      <section className="mb-8">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400">

          <Sparkles size={15} />

          DISCOVER SKYCAST

        </div>

        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">

          About{" "}

          <span className="bg-linear-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
            SkyCast.
          </span>

        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          Discover the story, features and technology
          behind your everyday weather companion.
        </p>

      </section>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-sky-400 via-blue-500 to-indigo-700 p-6 text-white sm:p-10 lg:p-14"
      >

        {/* Decorative Elements */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-white/5"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-2">

          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-md">

              <CloudSun size={16} />

              SMART WEATHER EXPERIENCE

            </div>

            <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              SkyCast
            </h2>

            <h3 className="mt-4 text-xl font-semibold text-white/90 sm:text-2xl">
              Your sky. Your forecast. Anywhere.
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              SkyCast is a modern weather application
              designed to make weather information
              accessible, understandable and visually
              engaging. Explore current conditions,
              discover new cities and prepare for the
              days ahead.
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-blue-600 shadow-xl transition hover:-translate-y-1"
            >

              Explore Weather

              <ArrowRight size={19} />

            </Link>

          </div>

          {/* Animated Weather Illustration */}
          <div
            aria-hidden="true"
            className="relative flex min-h-65 items-center justify-center sm:min-h-80"
          >

            <div className="absolute h-56 w-56 rounded-full border border-white/15 sm:h-72 sm:w-72" />

            <div className="absolute h-44 w-44 rounded-full border border-white/20 sm:h-56 sm:w-56" />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex h-40 w-40 items-center justify-center rounded-[40px] border border-white/25 bg-white/15 shadow-2xl backdrop-blur-md sm:h-48 sm:w-48"
            >

              <CloudSun
                size={110}
                strokeWidth={1.2}
              />

            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute left-[8%] top-[10%] flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-md"
            >

              <Sun size={32} />

            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
              }}
              className="absolute bottom-[8%] right-[8%] flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-md"
            >

              <CloudRain size={32} />

            </motion.div>

            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-[10%] left-[12%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-md"
            >

              <Wind size={28} />

            </motion.div>

          </div>

        </div>

      </motion.section>

      {/* Application Overview */}
      <section className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">

        {[
          {
            value: "24",
            label: "Popular Cities",
            icon: Globe,
          },
          {
            value: "6",
            label: "Continents",
            icon: Layers,
          },
          {
            value: "5 Days",
            label: "Daily Forecast",
            icon: CalendarDays,
          },
          {
            value: "24 Hours",
            label: "Hourly Forecast",
            icon: CloudSun,
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">

                <Icon size={23} />

              </div>

              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                {item.value}
              </h3>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                {item.label}
              </p>

            </motion.div>
          );
        })}

      </section>

      {/* Features */}
      <section className="mt-12">

        <div className="mb-7">

          <p className="mb-2 text-xs font-bold tracking-widest text-sky-500">
            WHAT SKYCAST OFFERS
          </p>

          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Everything You Need to Know the Weather.
          </h2>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Powerful features designed around simplicity
            and everyday convenience.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -5 }}
                className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >

                <div
                  className={`mb-5 flex h-13 w-13 items-center justify-center rounded-2xl ${feature.background} ${feature.color}`}
                >

                  <Icon
                    size={27}
                    strokeWidth={1.8}
                  />

                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {feature.description}
                </p>

              </motion.article>
            );
          })}

        </div>

      </section>

      {/* Technologies */}
      <section className="mt-12">

        <div className="mb-7">

          <p className="mb-2 text-xs font-bold tracking-widest text-sky-500">
            BUILT WITH MODERN TECHNOLOGY
          </p>

          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Technology Behind SkyCast.
          </h2>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            A combination of modern web technologies
            for an interactive and responsive experience.
          </p>

        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {TECHNOLOGIES.map((technology) => (
            <motion.div
              key={technology.name}
              whileHover={{ y: -4 }}
              className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5"
            >

              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${technology.background} ${technology.color}`}
              >

                <Layers size={23} />

              </div>

              <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {technology.name}
              </h3>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {technology.description}
              </p>

            </motion.div>
          ))}

        </div>

      </section>

      {/* Weather Provider & Privacy */}
      <section className="mt-10 grid gap-6 lg:grid-cols-2">

        {/* Weather Data Provider */}
        <div className={CARD_CLASS}>

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">

            <Globe size={29} />

          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Weather Data Provider
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            SkyCast uses Open-Meteo to retrieve
            current weather information, hourly
            predictions, daily forecasts and
            worldwide city search results.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Weather forecasts are estimates and
            may change as atmospheric conditions
            evolve. Always refer to official weather
            authorities for severe weather warnings.
          </p>

          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-500/10 px-4 py-3 text-sm font-semibold text-sky-600 transition hover:bg-sky-500/20 dark:text-sky-400"
          >

            Visit Open-Meteo

            <ExternalLink size={15} />

          </a>

        </div>

        {/* Privacy */}
        <div className={CARD_CLASS}>

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">

            <ShieldCheck size={29} />

          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Your Privacy Matters
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            SkyCast does not require registration
            or an account. Your favorite locations,
            recent searches and application
            preferences are stored locally in
            your browser.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            City search queries and selected location
            coordinates are sent to Open-Meteo to
            retrieve weather information. External
            font services may also receive standard
            browser requests.
          </p>

          <Link
            to="/settings"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-400"
          >

            Manage Your Preferences

            <ArrowRight size={16} />

          </Link>

        </div>

      </section>

      {/* Developer Section */}
      <section className="mt-10">

        <div className={CARD_CLASS}>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[28px] bg-linear-to-br from-sky-400 to-blue-700 text-white shadow-lg shadow-sky-500/20">

              <UserRound
                size={48}
                strokeWidth={1.5}
              />

            </div>

            <div className="flex-1">

              <p className="mb-2 text-xs font-bold tracking-widest text-sky-500">
                MEET THE DEVELOPER
              </p>

              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Charuni Hansika
              </h2>

              <div className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">

                <GraduationCap size={19} />

                Computer Science Undergraduate

              </div>

              <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                University of Ruhuna, Sri Lanka
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                SkyCast was developed as Task 03
                of the Datheon Full Stack Web
                Development Internship, combining
                modern frontend development, API
                integration, responsive design and
                interactive data visualization.
              </p>

              <a
                href="https://charuniliyanage.github.io/charuni-portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
              >

                View Portfolio

                <ExternalLink size={15} />

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* Final CTA */}
      <section className="mt-10 rounded-[32px] bg-linear-to-br from-sky-500 to-blue-700 px-6 py-12 text-center text-white sm:px-10">

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">

          <CloudSun
            size={37}
            strokeWidth={1.7}
          />

        </div>

        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Ready to Explore the Weather?
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/80">
          Discover weather conditions around the world,
          plan your days and stay informed with SkyCast.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-600 shadow-lg transition hover:-translate-y-1"
        >

          Back to Dashboard

          <ArrowRight size={18} />

        </Link>

      </section>

    </main>
  );
}