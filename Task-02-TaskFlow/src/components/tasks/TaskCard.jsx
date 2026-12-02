import { motion } from "framer-motion";

import {
  Check,
  Pencil,
  Trash2,
  CalendarDays,
  Flag,
  AlertCircle,
  CircleCheck,
} from "lucide-react";

import {
  formatDate,
  isOverdue,
  isDueToday,
} from "../../utils/taskUtils";

const categoryStyles = {
  Personal:
    "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400",
  University:
    "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  Work:
    "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400",
  Other:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
};

const priorityStyles = {
  High:
    "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  Medium:
    "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  Low:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
};

export default function TaskCard({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}) {
  const overdue = isOverdue(task);
  const dueToday = isDueToday(task);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`group relative overflow-hidden rounded-2xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-900 sm:p-5
      ${
        overdue
          ? "border-red-200 dark:border-red-500/30"
          : "border-slate-200 dark:border-slate-800"
      }`}
    >
      {/* Priority Indicator */}
      <div
        className={`absolute bottom-0 left-0 top-0 w-1
        ${
          task.completed
            ? "bg-emerald-500"
            : task.priority === "High"
              ? "bg-red-500"
              : task.priority === "Medium"
                ? "bg-amber-500"
                : "bg-emerald-500"
        }`}
      />

      <div className="flex items-start gap-3 sm:gap-4">

        {/* Completion Checkbox */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => onToggleComplete(task.id)}
          aria-label={
            task.completed
              ? `Mark ${task.title} as incomplete`
              : `Complete ${task.title}`
          }
          aria-pressed={task.completed}
          className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all
          ${
            task.completed
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-slate-300 hover:border-violet-500 dark:border-slate-600"
          }`}
        >
          {task.completed && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <Check size={16} strokeWidth={3} />
            </motion.span>
          )}
        </motion.button>

        {/* Task Content */}
        <div className="min-w-0 flex-1">

          {/* Task Title */}
          <h3
            className={`break-words text-base font-bold transition-all
            ${
              task.completed
                ? "text-slate-400 line-through"
                : "text-slate-900 dark:text-white"
            }`}
          >
            {task.title}
          </h3>

          {/* Description */}
          {task.description && (
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {task.description}
            </p>
          )}

          {/* Task Metadata */}
          <div className="mt-4 flex flex-wrap items-center gap-2">

            {/* Category */}
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold
              ${categoryStyles[task.category] || categoryStyles.Other}`}
            >
              {task.category}
            </span>

            {/* Priority */}
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold
              ${priorityStyles[task.priority] || priorityStyles.Medium}`}
            >
              <Flag size={12} />
              {task.priority}
            </span>

            {/* Due Date */}
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium
              ${
                overdue
                  ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                  : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              }`}
            >
              <CalendarDays size={13} />
              {formatDate(task.dueDate)}
            </span>

            {/* Completed Status */}
            {task.completed && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                <CircleCheck size={13} />
                Completed
              </span>
            )}

            {/* Overdue Status */}
            {overdue && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-600 dark:bg-red-500/15 dark:text-red-400">
                <AlertCircle size={13} />
                Overdue
              </span>
            )}

            {/* Today Status */}
            {!task.completed && dueToday && (
              <span className="rounded-lg bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
                Due Today
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex shrink-0 items-center gap-1">

          {/* Edit Button */}
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            title="Edit task"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-violet-100 hover:text-violet-600 dark:hover:bg-violet-500/15 dark:hover:text-violet-400"
          >
            <Pencil size={18} />
          </button>

          {/* Delete Button */}
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            title="Delete task"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-500/15 dark:hover:text-red-400"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}