import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

import { CloudRain } from "lucide-react";

import { motion } from "framer-motion";

import useWeatherContext from "../../hooks/useWeatherContext";

import { formatDate } from "../../utils/weatherUtils";

// Probability Level
function getProbabilityLevel(value) {
  if (!Number.isFinite(value)) {
    return {
      label: "Unavailable",
      color: "#94a3b8",
    };
  }

  if (value < 30) {
    return {
      label: "Low",
      color: "#38bdf8",
    };
  }

  if (value < 70) {
    return {
      label: "Moderate",
      color: "#3b82f6",
    };
  }

  return {
    label: "High",
    color: "#6366f1",
  };
}

// Custom Tooltip
function PrecipitationTooltip({
  active,
  payload,
  label,
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const value = payload[0].value;

  const probability =
    getProbabilityLevel(value);

  return (
    <div className="min-w-45 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900">

      <p className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
        {label}
      </p>

      <div className="flex items-center justify-between gap-5">

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <CloudRain
            size={16}
            className="text-sky-500"
          />

          Precipitation
        </div>

        <span
          className="text-lg font-bold"
          style={{
            color: probability.color,
          }}
        >
          {Number.isFinite(value)
            ? `${value}%`
            : "--"}
        </span>

      </div>

      <div
        className="mt-3 rounded-lg px-3 py-2 text-center text-xs font-semibold"
        style={{
          color: probability.color,
          backgroundColor:
            `${probability.color}15`,
        }}
      >
        {probability.label} Probability
      </div>

    </div>
  );
}

export default function PrecipitationChart({
  weather,
}) {
  const { theme } = useWeatherContext();

  if (!weather?.daily?.time?.length) {
    return null;
  }

  const { daily } = weather;

  const isDark = theme === "dark";

  // Next five days (excluding today)
  const chartData = daily.time
    .slice(1, 6)
    .map((date, index) => {
      const dayIndex = index + 1;

      const probability =
        daily.precipitation_probability_max?.[
          dayIndex
        ];

      return {
        day: formatDate(date, {
          weekday: "short",
          month: undefined,
          day: undefined,
        }),

        probability: Number.isFinite(probability)
          ? probability
          : null,
      };
    });

  const axisColor = isDark
    ? "#94a3b8"
    : "#64748b";

  const gridColor = isDark
    ? "#334155"
    : "#e2e8f0";

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
        delay: 0.1,
      }}
      className="min-w-0 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >

      {/* Chart Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">

          <CloudRain
            size={24}
            strokeWidth={1.8}
          />

        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Precipitation Probability
          </h3>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Maximum hourly chance of precipitation each day
          </p>
        </div>

      </div>

      {/* Bar Chart */}
      <div className="h-75 w-full min-w-0 sm:h-85">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <BarChart
            data={chartData}
            accessibilityLayer
            margin={{
              top: 20,
              right: 10,
              bottom: 5,
              left: 0,
            }}
            barCategoryGap="30%"
          >

            <CartesianGrid
              stroke={gridColor}
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tickMargin={12}
              tick={{
                fill: axisColor,
                fontSize: 12,
              }}
            />

            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              axisLine={false}
              tickLine={false}
              width={45}
              tickMargin={8}
              tickFormatter={(value) =>
                `${value}%`
              }
              tick={{
                fill: axisColor,
                fontSize: 12,
              }}
            />

            <Tooltip
              content={
                <PrecipitationTooltip />
              }
              cursor={{
                fill: isDark
                  ? "#33415550"
                  : "#e2e8f080",
              }}
            />

            <Bar
              dataKey="probability"
              name="Precipitation"
              radius={[8, 8, 0, 0]}
              maxBarSize={55}
              animationDuration={1000}
            >

              {chartData.map((item) => (
                <Cell
                  key={item.day}
                  fill={
                    getProbabilityLevel(
                      item.probability
                    ).color
                  }
                />
              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Probability Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />

          <span className="text-xs text-slate-500 dark:text-slate-400">
            Low
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />

          <span className="text-xs text-slate-500 dark:text-slate-400">
            Moderate
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />

          <span className="text-xs text-slate-500 dark:text-slate-400">
            High
          </span>

        </div>

      </div>

      {/* Chart Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">

        <p className="text-xs text-slate-400">
          Next 5 days · Local city time
        </p>

        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          Probability (%)
        </span>

      </div>

    </motion.section>
  );
}