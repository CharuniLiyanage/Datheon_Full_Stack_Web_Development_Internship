import { useState } from "react";

import {
  Sun,
  Moon,
  RefreshCw,
  Menu,
  X,
  LayoutDashboard,
  CalendarDays,
  Globe,
  Heart,
  Settings,
  Info,
} from "lucide-react";

import {
  NavLink,
  Link,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

const NAV_ITEMS = [
  {
    name: "Home",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Forecast",
    path: "/forecast",
    icon: CalendarDays,
  },
  {
    name: "Explore",
    path: "/explore",
    icon: Globe,
  },
  {
    name: "Favorites",
    path: "/favorites",
    icon: Heart,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
  {
    name: "About",
    path: "/about",
    icon: Info,
  },
];

export default function Header({
  theme = "light",
  unit = "C",
  loading = false,
  onToggleTheme,
  onChangeUnit,
  onRefresh,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMobileMenu();
        }
      }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90"
    >
      <div className="mx-auto max-w-400 px-3 sm:px-6 lg:px-8">

        {/* Main Navbar */}
        <div className="flex min-h-19 items-center justify-between gap-2">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center gap-2 sm:gap-3"
          >
            <img
              src={`${import.meta.env.BASE_URL}skycast.svg`}
              alt=""
              className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
            />

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Sky
                <span className="text-sky-500">
                  Cast
                </span>
              </h1>

              <p className="hidden text-[10px] font-medium text-slate-400 sm:block">
                Your sky. Your forecast.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 xl:flex"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`
                  }
                >
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                  />

                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          {/* Header Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">

            {/* Refresh Button */}
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              title="Refresh weather"
              aria-label="Refresh weather"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-sky-400 hover:text-sky-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-400 sm:flex"
            >
              <RefreshCw
                size={18}
                className={
                  loading ? "animate-spin" : ""
                }
              />
            </button>

            {/* Temperature Unit Switch */}
            <div className="hidden items-center rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800 sm:flex">

              {["C", "F"].map((temperatureUnit) => (
                <button
                  key={temperatureUnit}
                  type="button"
                  onClick={() =>
                    onChangeUnit(temperatureUnit)
                  }
                  aria-pressed={
                    unit === temperatureUnit
                  }
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    unit === temperatureUnit
                      ? "bg-white text-sky-600 shadow-sm dark:bg-slate-700 dark:text-sky-400"
                      : "text-slate-400 hover:text-slate-700 dark:hover:text-white"
                  }`}
                >
                  °{temperatureUnit}
                </button>
              ))}

            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title="Change appearance"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-400"
            >
              {theme === "dark" ? (
                <Sun
                  size={19}
                  className="text-amber-400"
                />
              ) : (
                <Moon size={19} />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen(
                  (previous) => !previous
                )
              }
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-300 xl:hidden"
            >
              {mobileMenuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>

          </div>

        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.25,
              }}
              className="overflow-hidden xl:hidden"
            >
              <div className="border-t border-slate-200 pb-5 pt-4 dark:border-slate-800">

                <nav
                  id="mobile-navigation"
                  aria-label="Mobile navigation"
                  className="space-y-1"
                >
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/"}
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                            isActive
                              ? "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"
                              : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                          }`
                        }
                      >
                        <Icon size={20} />

                        {item.name}
                      </NavLink>
                    );
                  })}
                </nav>

                {/* Small Screen Controls */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800 sm:hidden">

                  <div>
                    <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Temperature Unit
                    </p>

                    <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                      {["C", "F"].map(
                        (temperatureUnit) => (
                          <button
                            key={temperatureUnit}
                            type="button"
                            onClick={() =>
                              onChangeUnit(
                                temperatureUnit
                              )
                            }
                            aria-pressed={
                              unit === temperatureUnit
                            }
                            className={`rounded-lg px-5 py-2 text-sm font-bold transition ${
                              unit === temperatureUnit
                                ? "bg-white text-sky-600 shadow-sm dark:bg-slate-700 dark:text-sky-400"
                                : "text-slate-400"
                            }`}
                          >
                            °{temperatureUnit}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onRefresh}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-500 transition hover:text-sky-500 disabled:opacity-50 dark:border-slate-700 dark:text-slate-400"
                  >
                    <RefreshCw
                      size={17}
                      className={
                        loading
                          ? "animate-spin"
                          : ""
                      }
                    />

                    Refresh
                  </button>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </header>
  );
}