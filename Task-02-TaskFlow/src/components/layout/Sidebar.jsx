import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  CalendarClock,
  CircleCheck,
  CheckCheck,
  X,
  Sparkles,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "All Tasks", icon: ListTodo },
  { name: "Today", icon: CalendarDays },
  { name: "Upcoming", icon: CalendarClock },
  { name: "Completed", icon: CircleCheck },
];

const categories = [
  { name: "Personal", color: "bg-violet-500" },
  { name: "University", color: "bg-blue-500" },
  { name: "Work", color: "bg-orange-500" },
  { name: "Other", color: "bg-emerald-500" },
];

export default function Sidebar({
  activePage = "Overview",
  onNavigate,
  activeCategory = "All",
  onCategoryChange,
  isOpen = false,
  onClose,
}) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-6 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}taskflow.svg`}
              alt="TaskFlow Logo"
              className="h-11 w-11 shrink-0 rounded-xl"
            />

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Task
                <span className="text-violet-600 dark:text-violet-400">
                  Flow
                </span>
              </h1>

              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Productivity Manager
              </p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          {/* Workspace */}
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <nav
            aria-label="Workspace navigation"
            className="space-y-1.5"
          >
            {navigation.map(({ name, icon: Icon }) => {
              const isActive = activePage === name;

              return (
                <button
                  key={name}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    onNavigate(name);
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-all ${
                    isActive
                      ? "bg-violet-100 font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-400"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  <span>{name}</span>
                </button>
              );
            })}
          </nav>

          {/* Categories */}
          <div className="mt-9">
            <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Categories
            </p>

            <div className="space-y-1.5">
              {categories.map((category) => {
                const isActive =
                  activeCategory === category.name;

                return (
                  <button
                    key={category.name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      onCategoryChange(
                        isActive ? "All" : category.name
                      );
                      onClose();
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-all ${
                      isActive
                        ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${category.color}`}
                    />

                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="p-4">
          {/* Motivation Card */}
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-violet-600 to-purple-700 p-4 text-white shadow-lg shadow-violet-500/15">
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-white/10" />

            <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/10" />

            <div className="relative">
              <Sparkles size={23} className="mb-3" />

              <h3 className="text-sm font-bold">
                Stay Productive!
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-violet-100">
                Small steps every day lead to big
                achievements.
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
                <CheckCheck size={16} />
                You've got this!
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-5 border-t border-slate-200 pt-4 text-center dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              TaskFlow v1.0
            </p>

            <p className="mt-1 text-[10px] text-slate-400">
              Organize. Focus. Achieve.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}