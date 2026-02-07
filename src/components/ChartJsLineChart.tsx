"use client";

import { useMemo } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

function buildSeries(points: number) {
  const labels = Array.from({ length: points }, (_, i) => `${i + 1}`);
  const data = Array.from({ length: points }, (_, i) =>
    Math.round(50 + 12 * Math.sin(i / 35) + (i % 17) - 8),
  );
  return { labels, data };
}

export type ChartJsLineChartProps = {
  points?: number;
};

export function ChartJsLineChart({ points = 10 }: ChartJsLineChartProps) {
  const chartData = useMemo<ChartData<"line">>(() => {
    const series = buildSeries(points);
    return {
      labels: series.labels,
      datasets: [
        {
          label: `Chart.js (${points.toLocaleString()} points)`,
          data: series.data,
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.10)",
          pointRadius: points <= 200 ? 2 : 0,
          tension: 0.25,
          fill: true,
          borderWidth: 2,
        },
      ],
    };
  }, [points]);

  const options = useMemo<ChartOptions<"line">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: { position: "top" },
        title: { display: false },
        tooltip: { intersect: false, mode: "index" },
      },
      interaction: { intersect: false, mode: "index" },
      scales: {
        y: { beginAtZero: true },
        x: {
          ticks: { maxTicksLimit: 12 },
        },
      },
    }),
    [],
  );

  return (
    <div className="h-72 w-full rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Line Chart (react-chartjs-2)
        </h2>
      </div>
      <div className="h-56">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
