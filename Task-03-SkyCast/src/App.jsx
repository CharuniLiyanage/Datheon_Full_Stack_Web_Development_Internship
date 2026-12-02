import {
  useEffect,
  lazy,
  Suspense,
} from "react";

import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { MotionConfig } from "framer-motion";

import WeatherProvider from "./context/WeatherProvider";
import useWeatherContext from "./hooks/useWeatherContext";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import LoadingSpinner from "./components/common/LoadingSpinner";

// Home page - initial loading
import Home from "./pages/Home";

// Lazy-loaded pages
const ForecastPage = lazy(
  () => import("./pages/ForecastPage")
);

const Explore = lazy(
  () => import("./pages/Explore")
);

const Favorites = lazy(
  () => import("./pages/Favorites")
);

const Settings = lazy(
  () => import("./pages/Settings")
);

const About = lazy(
  () => import("./pages/About")
);

// Scroll to top when navigating
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

// Page loading fallback
function PageLoader() {
  return (
    <main className="mx-auto w-full max-w-400 flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <LoadingSpinner message="Loading page..." />
    </main>
  );
}

// Application layout
function AppLayout() {
  const {
    theme,
    unit,
    loading,
    toggleTheme,
    changeUnit,
    refreshWeather,
  } = useWeatherContext();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">

      <ScrollToTop />

      <Header
        theme={theme}
        unit={unit}
        loading={loading}
        onToggleTheme={toggleTheme}
        onChangeUnit={changeUnit}
        onRefresh={refreshWeather}
      />

      <Suspense fallback={<PageLoader />}>

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/forecast"
            element={<ForecastPage />}
          />

          <Route
            path="/explore"
            element={<Explore />}
          />

          <Route
            path="/favorites"
            element={<Favorites />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </Suspense>

      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">

      <WeatherProvider>

        <HashRouter>
          <AppLayout />
        </HashRouter>

      </WeatherProvider>

    </MotionConfig>
  );
}