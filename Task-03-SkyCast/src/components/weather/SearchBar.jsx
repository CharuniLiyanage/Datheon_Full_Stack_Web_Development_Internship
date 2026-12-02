import { useState, useEffect, useRef } from "react";

import {
  Search,
  MapPin,
  LoaderCircle,
  X,
  Globe2,
} from "lucide-react";

import { searchCities } from "../../services/weatherApi";

export default function SearchBar({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Search cities with debounce
  useEffect(() => {
    if (query.trim().length < 2 || !isOpen) {
      return;
    }

    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const cities = await searchCities(
          query,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setResults(cities);
          setActiveIndex(-1);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message);
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setLoading(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);
    setResults([]);
    setError("");
    setActiveIndex(-1);
    setLoading(value.trim().length >= 2);
    setIsOpen(true);
  }

  function handleSelect(city) {
    onSelectCity(city);

    setQuery("");
    setResults([]);
    setError("");
    setLoading(false);
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleClear() {
    setQuery("");
    setResults([]);
    setError("");
    setLoading(false);
    setActiveIndex(-1);
    setIsOpen(false);

    inputRef.current?.focus();
  }

  // Keyboard navigation
  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setIsOpen(false);
      setLoading(false);
      return;
    }

    if (!isOpen || results.length === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((previous) =>
        (previous + 1) % results.length
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((previous) =>
        previous <= 0
          ? results.length - 1
          : previous - 1
      );
    }

    if (
      event.key === "Enter" &&
      activeIndex >= 0
    ) {
      event.preventDefault();
      handleSelect(results[activeIndex]);
    }
  }

  const showDropdown =
    isOpen && query.trim().length >= 2;

  return (
    <div
      ref={containerRef}
      className="relative z-40 w-full"
    >
      {/* Search Input */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition-all focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-sky-500/10 dark:border-slate-700 dark:bg-slate-900">

        <Search
          size={22}
          className="shrink-0 text-sky-500"
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => {
            if (query.trim().length >= 2) {
              setLoading(true);
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search for any city..."
          autoComplete="off"
          role="combobox"
          aria-label="Search cities"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          aria-controls={
            showDropdown
              ? "city-search-results"
              : undefined
          }
          aria-activedescendant={
            showDropdown && activeIndex >= 0
              ? `city-result-${activeIndex}`
              : undefined
          }
          className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400 dark:text-white sm:text-base"
        />

        {loading && (
          <LoaderCircle
            size={20}
            className="shrink-0 animate-spin text-sky-500"
          />
        )}

        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        )}

        {!query && (
          <Globe2
            size={20}
            className="shrink-0 text-slate-400"
          />
        )}
      </div>

      {/* Search Results */}
      {showDropdown && (
        <div className="absolute top-full right-0 left-0 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">

          <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Search Results
            </p>
          </div>

          <div
            id="city-search-results"
            role="listbox"
            aria-label="Matching cities"
            className="max-h-80 overflow-y-auto"
          >
            {results.map((city, index) => (
              <div
                key={city.id}
                id={`city-result-${index}`}
                role="option"
                aria-selected={activeIndex === index}
                onMouseEnter={() =>
                  setActiveIndex(index)
                }
                onMouseDown={(event) =>
                  event.preventDefault()
                }
                onClick={() => handleSelect(city)}
                className={`flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition ${
                  activeIndex === index
                    ? "bg-sky-50 dark:bg-sky-500/10"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
                  <MapPin size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-800 dark:text-white">
                    {city.name}
                  </p>

                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {[city.admin1, city.country]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>

                <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {city.country_code}
                </span>
              </div>
            ))}
          </div>

          {loading && (
            <div
              role="status"
              className="flex items-center justify-center gap-2 p-5 text-sm text-slate-500"
            >
              <LoaderCircle
                size={18}
                className="animate-spin text-sky-500"
              />

              Searching cities...
            </div>
          )}

          {!loading && error && (
            <div
              role="alert"
              className="p-5 text-center text-sm text-red-500"
            >
              {error}
            </div>
          )}

          {!loading &&
            !error &&
            results.length === 0 && (
              <div
                role="status"
                className="p-6 text-center"
              >
                <MapPin
                  size={30}
                  className="mx-auto mb-2 text-slate-300"
                />

                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  No cities found
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Try searching for another city.
                </p>
              </div>
            )}
        </div>
      )}
    </div>
  );
}