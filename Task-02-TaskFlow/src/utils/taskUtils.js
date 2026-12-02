export const CATEGORIES = [
  "Personal",
  "University",
  "Work",
  "Other",
];

export const PRIORITIES = [
  "Low",
  "Medium",
  "High",
];

// Get today's date in local YYYY-MM-DD format
export function getTodayDate() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Check whether a task is overdue
export function isOverdue(task) {
  return (
    !task.completed &&
    Boolean(task.dueDate) &&
    task.dueDate < getTodayDate()
  );
}

// Check whether a task is due today
export function isDueToday(task) {
  return task.dueDate === getTodayDate();
}

// Check whether a task is upcoming
export function isUpcoming(task) {
  return (
    !task.completed &&
    Boolean(task.dueDate) &&
    task.dueDate > getTodayDate()
  );
}

// Format date for display
export function formatDate(date) {
  if (!date) return "No due date";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
}

// Create a new task
export function createTask(taskData) {
  return {
    id: crypto.randomUUID(),
    title: taskData.title.trim(),
    description: taskData.description?.trim() || "",
    category: taskData.category,
    priority: taskData.priority,
    dueDate: taskData.dueDate || "",
    completed: false,
    createdAt: new Date().toISOString(),
  };
}