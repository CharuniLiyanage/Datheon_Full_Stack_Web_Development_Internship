import {
  ListTodo,
  Clock3,
  CircleCheck,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

import { motion } from "framer-motion";

export default function StatsCards({ tasks = [] }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const inProgress = tasks.filter(
    (task) => !task.completed
  ).length;

  const overdue = tasks.filter(
    (task) =>
      !task.completed &&
      task.dueDate &&
      new Date(`${task.dueDate}T00:00:00`) < today
  ).length;

  const progress =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    {
      title: "Total Tasks",
      value: total,
      icon: ListTodo,
      description: "All your tasks",
      iconStyle:
        "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
    },
    {
      title: "In Progress",
      value: inProgress,
      icon: Clock3,
      description: "Waiting to be completed",
      iconStyle:
        "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
    },
    {
      title: "Completed",
      value: completed,
      icon: CircleCheck,
      description: "Successfully finished",
      iconStyle:
        "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    {
      title: "Overdue",
      value: overdue,
      icon: AlertCircle,
      description: "Need your attention",
      iconStyle:
        "bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400",
    },
  ];

  return (
    <section className="space-y-6">

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {stat.title}
                </p>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconStyle}`}
                >
                  <Icon size={22} />
                </div>
              </div>

              <h3 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {stat.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Productivity Progress Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-violet-700 to-indigo-700 p-6 text-white shadow-lg shadow-violet-500/15 sm:p-8"
      >
        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-20 h-52 w-52 rounded-full bg-white/5" />

        <div className="relative">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp size={21} />

                <h3 className="text-lg font-bold">
                  Your Productivity
                </h3>
              </div>

              <p className="mt-2 text-sm text-violet-200">
                {completed} of {total} tasks completed
              </p>
            </div>

            <span className="text-3xl font-extrabold sm:text-4xl">
              {progress}%
            </span>
          </div>

          {/* Progress Bar */}
          <div
            role="progressbar"
            aria-label="Task completion progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-6 h-3 overflow-hidden rounded-full bg-white/20"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.7 }}
              className="h-full rounded-full bg-white"
            />
          </div>

          <p className="mt-4 text-xs text-violet-100">
            {total === 0
              ? "Create your first task and start your journey!"
              : progress === 100
                ? "Amazing! You've completed all your tasks!"
                : "Keep going! Every completed task is a step forward."}
          </p>
        </div>
      </motion.div>
    </section>
  );
}