import { AnimatePresence, motion } from "framer-motion";
import { ListTodo, Plus, SearchX } from "lucide-react";

import TaskCard from "./TaskCard";

export default function TaskList({
  tasks = [],
  totalTasks = 0,
  onToggleComplete,
  onEdit,
  onDelete,
  onAddTask,
}) {
  const isEmpty = totalTasks === 0;

  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900"
      >
        {/* Empty State Icon */}
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
          {isEmpty ? (
            <ListTodo size={36} />
          ) : (
            <SearchX size={36} />
          )}
        </div>

        {/* Empty State Title */}
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {isEmpty ? "No tasks yet" : "No matching tasks"}
        </h3>

        {/* Empty State Description */}
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {isEmpty
            ? "Start organizing your day by creating your first task. Every great achievement begins with a small step."
            : "There are no tasks matching your current view. Try changing your filters or create a new task."}
        </p>

        {/* Create Task Button */}
        <button
          type="button"
          onClick={onAddTask}
          className="mt-6 flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-700 active:scale-95"
        >
          <Plus size={18} />
          Create Task
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div layout className="space-y-3">
      <AnimatePresence initial={false}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}