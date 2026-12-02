import {
  Search,
  SlidersHorizontal,
  ArrowDownUp,
  RotateCcw,
  X,
} from "lucide-react";

import {
  CATEGORIES,
  PRIORITIES,
} from "../../utils/taskUtils";

export default function TaskFilters({
  filters,
  onChange,
  onReset,
}) {
  const selectStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";

  const labelStyle =
    "mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400";

  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "All" ||
    filters.category !== "All" ||
    filters.priority !== "All" ||
    filters.sortBy !== "newest";

  const updateFilter = (name, value) => {
    onChange({
      ...filters,
      [name]: value,
    });
  };

  return (
    <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">

      {/* Filter Header */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            size={19}
            className="text-violet-600 dark:text-violet-400"
          />

          <h3 className="text-sm font-bold">
            Search & Filters
          </h3>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-500/10"
          >
            <RotateCcw size={14} />
            Reset Filters
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search
          size={19}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="search"
          value={filters.search}
          onChange={(event) =>
            updateFilter("search", event.target.value)
          }
          placeholder="Search tasks by title or description..."
          aria-label="Search tasks"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white [&::-webkit-search-cancel-button]:hidden"
        />

        {filters.search && (
          <button
            type="button"
            onClick={() => updateFilter("search", "")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:text-violet-600"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Filter Options */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

        {/* Status Filter */}
        <div>
          <label
            htmlFor="filter-status"
            className={labelStyle}
          >
            Status
          </label>

          <select
            id="filter-status"
            value={filters.status}
            onChange={(event) =>
              updateFilter("status", event.target.value)
            }
            className={selectStyle}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label
            htmlFor="filter-category"
            className={labelStyle}
          >
            Category
          </label>

          <select
            id="filter-category"
            value={filters.category}
            onChange={(event) =>
              updateFilter("category", event.target.value)
            }
            className={selectStyle}
          >
            <option value="All">All Categories</option>

            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Priority Filter */}
        <div>
          <label
            htmlFor="filter-priority"
            className={labelStyle}
          >
            Priority
          </label>

          <select
            id="filter-priority"
            value={filters.priority}
            onChange={(event) =>
              updateFilter("priority", event.target.value)
            }
            className={selectStyle}
          >
            <option value="All">All Priorities</option>

            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Options */}
        <div>
          <label
            htmlFor="filter-sort"
            className={`${labelStyle} flex items-center gap-1.5`}
          >
            <ArrowDownUp size={13} />
            Sort By
          </label>

          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(event) =>
              updateFilter("sortBy", event.target.value)
            }
            className={selectStyle}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">High Priority First</option>
            <option value="alphabetical">Alphabetical A–Z</option>
          </select>
        </div>
      </div>
    </section>
  );
}