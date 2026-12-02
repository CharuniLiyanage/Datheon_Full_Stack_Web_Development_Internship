import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2, AlertTriangle } from "lucide-react";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import StatsCards from "./components/dashboard/StatsCards";
import TaskForm from "./components/tasks/TaskForm";
import TaskList from "./components/tasks/TaskList";
import TaskFilters from "./components/tasks/TaskFilters";

import useLocalStorage from "./hooks/useLocalStorage";
import useModalFocus from "./hooks/useModalFocus";

import {
  createTask,
  isDueToday,
  isUpcoming,
  isOverdue,
} from "./utils/taskUtils";

const DEFAULT_FILTERS = {
  search: "",
  status: "All",
  category: "All",
  priority: "All",
  sortBy: "newest",
};

const PRIORITY_ORDER = {
  High: 1,
  Medium: 2,
  Low: 3,
};

export default function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [theme, setTheme] = useLocalStorage(
    "taskflow-theme",
    "light"
  );

  const [tasks, setTasks] = useLocalStorage(
    "taskflow-tasks",
    []
  );

  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const modalOpen = formOpen || Boolean(deletingTask);
  useModalFocus(modalOpen);
  
  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);

  // Prevent background scrolling
  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen]);

  // Close modal using Escape
  useEffect(() => {
    if (!modalOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setFormOpen(false);
        setDeletingTask(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [modalOpen]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
  };

  // Sidebar navigation
  const handleNavigate = (page) => {
    setActivePage(page);
    setFilters({ ...DEFAULT_FILTERS });
  };

  // Sidebar category selection
  const handleCategoryChange = (category) => {
    setActivePage("All Tasks");

    setFilters({
      ...DEFAULT_FILTERS,
      category,
    });
  };

  // Update search and filters
  const handleFilterChange = (newFilters) => {
    // Avoid conflicting status filters on restricted pages
    if (
      activePage === "Completed" &&
      newFilters.status !== "All" &&
      newFilters.status !== "Completed"
    ) {
      setActivePage("All Tasks");
    }

    if (
      activePage === "Upcoming" &&
      ["Completed", "Overdue"].includes(newFilters.status)
    ) {
      setActivePage("All Tasks");
    }

    if (
      activePage === "Today" &&
      newFilters.status === "Overdue"
    ) {
      setActivePage("All Tasks");
    }

    setFilters(newFilters);
  };

  // Reset filters
  const handleResetFilters = () => {
    setFilters({ ...DEFAULT_FILTERS });
  };

  // Open create task form
  const handleAddTask = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  // Open edit task form
  const handleEditTask = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  // Close task form
  const handleCloseForm = () => {
    setFormOpen(false);
  };

  // Create or update task
  const handleSaveTask = (taskData) => {
    const updatedAt = new Date().toISOString();

    if (editingTask) {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                ...taskData,
                updatedAt,
              }
            : task
        )
      );
    } else {
      const newTask = createTask(taskData);

      setTasks((previousTasks) => [
        newTask,
        ...previousTasks,
      ]);
    }

    setActivePage("Overview");
    setFilters({ ...DEFAULT_FILTERS });
    handleCloseForm();
  };

  // Toggle task completion
  const handleToggleComplete = (taskId) => {
    const updatedAt = new Date().toISOString();

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              completedAt: task.completed
                ? null
                : updatedAt,
              updatedAt,
            }
          : task
      )
    );
  };

  // Open delete confirmation
  const handleDeleteTask = (taskId) => {
    const selectedTask = tasks.find(
      (task) => task.id === taskId
    );

    if (selectedTask) {
      setDeletingTask(selectedTask);
    }
  };

  // Confirm task deletion
  const handleConfirmDelete = () => {
    if (!deletingTask) return;

    setTasks((previousTasks) =>
      previousTasks.filter(
        (task) => task.id !== deletingTask.id
      )
    );

    setDeletingTask(null);
  };

  // Search, filter and sort tasks
  const visibleTasks = tasks
    .filter((task) => {
      // Sidebar page filtering
      switch (activePage) {
        case "Today":
          if (!isDueToday(task)) return false;
          break;

        case "Upcoming":
          if (!isUpcoming(task)) return false;
          break;

        case "Completed":
          if (!task.completed) return false;
          break;

        default:
          break;
      }

      // Search filtering
      const searchTerm = filters.search
        .trim()
        .toLowerCase();

      if (searchTerm) {
        const searchableText = `
          ${task.title}
          ${task.description || ""}
        `.toLowerCase();

        if (!searchableText.includes(searchTerm)) {
          return false;
        }
      }

      // Category filtering
      if (
        filters.category !== "All" &&
        task.category !== filters.category
      ) {
        return false;
      }

      // Priority filtering
      if (
        filters.priority !== "All" &&
        task.priority !== filters.priority
      ) {
        return false;
      }

      // Status filtering
      switch (filters.status) {
        case "Pending":
          if (task.completed) return false;
          break;

        case "Completed":
          if (!task.completed) return false;
          break;

        case "Overdue":
          if (!isOverdue(task)) return false;
          break;

        default:
          break;
      }

      return true;
    })
    .sort((firstTask, secondTask) => {
      switch (filters.sortBy) {
        case "oldest":
          return (
            new Date(firstTask.createdAt) -
            new Date(secondTask.createdAt)
          );

        case "dueDate": {
          // Tasks without due dates appear last
          const firstDate =
            firstTask.dueDate || "9999-12-31";

          const secondDate =
            secondTask.dueDate || "9999-12-31";

          return firstDate.localeCompare(secondDate);
        }

        case "priority":
          return (
            (PRIORITY_ORDER[firstTask.priority] || 4) -
            (PRIORITY_ORDER[secondTask.priority] || 4)
          );

        case "alphabetical":
          return firstTask.title.localeCompare(
            secondTask.title,
            undefined,
            { sensitivity: "base" }
          );

        case "newest":
        default:
          return (
            new Date(secondTask.createdAt) -
            new Date(firstTask.createdAt)
          );
      }
    });

  // Dynamic task section title
  const taskSectionTitle =
    filters.category !== "All"
      ? `${filters.category} Tasks`
      : activePage === "Overview"
        ? "My Tasks"
        : activePage;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        activeCategory={filters.category}
        onCategoryChange={handleCategoryChange}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Layout */}
      <div className="min-h-screen lg:ml-64">

        {/* Header */}
        <Header
          activePage={activePage}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSidebar={() => setSidebarOpen(true)}
          onAddTask={handleAddTask}
        />

        {/* Main Content */}
        <main className="mx-auto max-w-400 space-y-8 p-4 sm:p-6 lg:p-8">

          {/* Overview */}
          {activePage === "Overview" && (
            <>
              <section>
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Welcome to TaskFlow! 👋
                </h2>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
                  Organize your tasks, stay focused, and make
                  every day productive.
                </p>
              </section>

              <StatsCards tasks={tasks} />
            </>
          )}

          {/* Tasks Section */}
          <section>
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">
                  {taskSectionTitle}
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Manage and organize your daily activities.
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
                {visibleTasks.length}{" "}
                {visibleTasks.length === 1 ? "Task" : "Tasks"}
              </span>
            </div>

            {/* Search and Filters */}
            <TaskFilters
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
            />

            {/* Results Summary */}
            {tasks.length > 0 && (
              <p
                aria-live="polite"
                className="mb-4 text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                Showing {visibleTasks.length} of{" "}
                {tasks.length} tasks
              </p>
            )}

            {/* Task List */}
            <TaskList
              tasks={visibleTasks}
              totalTasks={tasks.length}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onAddTask={handleAddTask}
            />
          </section>

          {/* Footer */}
          <footer className="pb-2 text-center text-xs text-slate-400">
            Designed for a more productive you. 💜
          </footer>
        </main>
      </div>

      {/* Create / Edit Task Modal */}
      <AnimatePresence>
        {formOpen && (
          <TaskForm
            key={editingTask?.id || "new-task"}
            task={editingTask}
            onSave={handleSaveTask}
            onClose={handleCloseForm}
          />
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingTask && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeletingTask(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-title"
              aria-describedby="delete-description"
              className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400">
                <AlertTriangle size={30} />
              </div>

              <h2
                id="delete-title"
                className="mt-5 text-center text-xl font-bold"
              >
                Delete Task?
              </h2>

              <p
                id="delete-description"
                className="mt-3 text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400"
              >
                Are you sure you want to delete{" "}
                <span className="break-words font-semibold text-slate-800 dark:text-white">
                  &quot;{deletingTask.title}&quot;
                </span>
                ? This action cannot be undone.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setDeletingTask(null)}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-700 active:scale-95"
                >
                  <Trash2 size={17} />
                  Delete Task
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}