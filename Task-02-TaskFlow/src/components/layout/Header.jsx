import {
  Menu,
  Sun,
  Moon,
  Plus,
  CalendarDays,
} from "lucide-react";

export default function Header({
  activePage = "Overview",
  theme = "light",
  onToggleTheme,
  onOpenSidebar,
  onAddTask,
}) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

        {/* Left Section */}
        <div className="flex min-w-0 items-center gap-3">

          {/* Mobile Menu */}
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open sidebar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          >
            <Menu size={21} />
          </button>

          {/* Page Title */}
          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {activePage}
            </h2>

            <div className="mt-1 hidden items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:flex">
              <CalendarDays size={14} />
              <span>{currentDate}</span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}
          </button>

          {/* New Task Button */}
          <button
            type="button"
            onClick={onAddTask}
            aria-label="Create new task"
            className="flex h-10 items-center justify-center gap-2 rounded-xl bg-violet-600 px-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-700 active:scale-95 sm:px-5"
          >
            <Plus size={19} />

            <span className="hidden sm:inline">
              New Task
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}