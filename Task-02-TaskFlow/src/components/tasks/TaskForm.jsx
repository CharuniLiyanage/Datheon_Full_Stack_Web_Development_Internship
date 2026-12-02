import { useState } from "react";
import { motion } from "framer-motion";
import {
  X,
  Plus,
  Pencil,
  Save,
  CalendarDays,
  Flag,
  FolderOpen,
} from "lucide-react";

import {
  CATEGORIES,
  PRIORITIES,
  getTodayDate,
} from "../../utils/taskUtils";

export default function TaskForm({
  task = null,
  onSave,
  onClose,
}) {
  const isEditing = Boolean(task);

  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    category: task?.category || "Personal",
    priority: task?.priority || "Medium",
    dueDate: task?.dueDate ?? getTodayDate(),
  });

  const [error, setError] = useState("");

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white";

  const labelStyle =
    "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    onSave({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") onClose();
        }}
        className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 p-5 dark:border-slate-800 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
              {isEditing ? (
                <Pencil size={23} />
              ) : (
                <Plus size={25} />
              )}
            </div>

            <div>
              <h2
                id="task-form-title"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                {isEditing ? "Edit Task" : "Create New Task"}
              </h2>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {isEditing
                  ? "Update your task details."
                  : "Plan your next achievement."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close task form"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-5 sm:p-6"
        >
          {/* Task Title */}
          <div>
            <label
              htmlFor="task-title"
              className={labelStyle}
            >
              Task Title <span className="text-red-500">*</span>
            </label>

            <input
              id="task-title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What do you need to do?"
              maxLength={100}
              autoFocus
              required
              className={inputStyle}
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="task-description"
              className={labelStyle}
            >
              Description
            </label>

            <textarea
              id="task-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details about your task..."
              rows={3}
              maxLength={500}
              className={`${inputStyle} resize-none`}
            />

            <p className="mt-1 text-right text-xs text-slate-400">
              {formData.description.length}/500
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Category */}
            <div>
              <label
                htmlFor="task-category"
                className={`${labelStyle} flex items-center gap-2`}
              >
                <FolderOpen size={16} />
                Category
              </label>

              <select
                id="task-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputStyle}
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label
                htmlFor="task-priority"
                className={`${labelStyle} flex items-center gap-2`}
              >
                <Flag size={16} />
                Priority
              </label>

              <select
                id="task-priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={inputStyle}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label
              htmlFor="task-due-date"
              className={`${labelStyle} flex items-center gap-2`}
            >
              <CalendarDays size={16} />
              Due Date
            </label>

            <input
              id="task-due-date"
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className={`${inputStyle} dark:[color-scheme:dark]`}
            />
          </div>

          {/* Validation Error */}
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400"
            >
              {error}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-700 active:scale-95"
            >
              {isEditing ? (
                <Save size={18} />
              ) : (
                <Plus size={18} />
              )}

              {isEditing ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}