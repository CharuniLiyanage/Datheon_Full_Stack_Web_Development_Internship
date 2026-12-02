import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { TrendingUp } from "lucide-react";

import { motion } from "framer-motion";

import useWeatherContext from "../../hooks/useWeatherContext";

import {
  formatDate,
  toFahrenheit,
} from "../../utils/weatherUtils";

// Custom Chart Tooltip
function TemperatureTooltip({
  active,
  payload,
  label,
  unit,
}) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="min-w-40 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900">

      <p className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
        {label}
      </p>

      <div className="space-y-2">

        {payload.map((item) => (
          <div
            key={item.dataKey}
            className="flex items-center justify-between gap-5"
          >
            <div className="flex items-center gap-2">

              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-xs text-slate-500 dark:text-slate-400">
                {item.name}
              </span>

            </div>

            <span
              className="text-sm font-bold"
              style={{ color: item.color }}
            >
              {item.value}°{unit}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default function TemperatureChart({
  weather,
  unit = "C",
}) {
  const { theme } = useWeatherContext();

  if (!weather?.daily?.time?.length) {
    return null;
  }

  const { daily } = weather;

  const isDark = theme === "dark";

  function convertTemperature(value) {
    if (!Number.isFinite(value)) {
      return null;
    }

    return Number(
      (
        unit === "F"
          ? toFahrenheit(value)
          : value
      ).toFixed(1)
    );
  }

  // Next five days (excluding today)
  const chartData = daily.time
    .slice(1, 6)
    .map((date, index) => {
      const dayIndex = index + 1;

      return {
        day: formatDate(date, {
          weekday: "short",
          month: undefined,
          day: undefined,
        }),

        maximum: convertTemperature(
          daily.temperature_2m_max[dayIndex]
        ),

        minimum: convertTemperature(
          daily.temperature_2m_min[dayIndex]
        ),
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
      }}
      className="min-w-0 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >

      {/* Chart Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">
          <TrendingUp
            size={24}
            strokeWidth={1.8}
          />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Temperature Trends
          </h3>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Daily maximum and minimum temperatures
          </p>
        </div>

      </div>

      {/* Temperature Chart */}
      <div className="h-75 w-full min-w-0 sm:h-85">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart
            data={chartData}
            accessibilityLayer
            margin={{
              top: 15,
              right: 15,
              bottom: 5,
              left: 0,
            }}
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
              axisLine={false}
              tickLine={false}
              width={45}
              tickMargin={8}
              domain={[
                "dataMin - 3",
                "dataMax + 3",
              ]}
              tickFormatter={(value) =>
                `${Math.round(value)}°`
              }
              tick={{
                fill: axisColor,
                fontSize: 12,
              }}
            />

            <Tooltip
              content={
                <TemperatureTooltip
                  unit={unit}
                />
              }
              cursor={{
                stroke: axisColor,
                strokeDasharray: "4 4",
              }}
            />

            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={9}
              wrapperStyle={{
                paddingTop: 20,
                fontSize: 12,
              }}
            />

            {/* Maximum Temperature */}
            <Line
              type="monotone"
              dataKey="maximum"
              name="Maximum"
              stroke="#f97316"
              strokeWidth={3}
              dot={{
                r: 5,
                fill: "#f97316",
                stroke: isDark
                  ? "#0f172a"
                  : "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 7,
                strokeWidth: 2,
              }}
              animationDuration={1000}
            />

            {/* Minimum Temperature */}
            <Line
              type="monotone"
              dataKey="minimum"
              name="Minimum"
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={{
                r: 5,
                fill: "#0ea5e9",
                stroke: isDark
                  ? "#0f172a"
                  : "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 7,
                strokeWidth: 2,
              }}
              animationDuration={1000}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* Chart Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">

        <p className="text-xs text-slate-400">
          Next 5 days · Local city time
        </p>

        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          {unit === "C"
            ? "Celsius (°C)"
            : "Fahrenheit (°F)"}
        </span>

      </div>

    </motion.section>
  );
}