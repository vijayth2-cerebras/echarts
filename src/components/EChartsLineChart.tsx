"use client";

import { useMemo } from "react";
import ReactECharts from "echarts-for-react";
import type { EChartsOption } from "echarts";

function buildSeries(points: number) {
  const x = Array.from({ length: points }, (_, i) => i + 1);
  const y = Array.from({ length: points }, (_, i) =>
    Math.round(50 + 12 * Math.sin(i / 35) + (i % 17) - 8),
  );
  return { x, y };
}

export type EChartsLineChartProps = {
  points?: number;
};

export function EChartsLineChart({ points = 10 }: EChartsLineChartProps) {
  const option = useMemo<EChartsOption>(() => {
    const series = buildSeries(points);
    return {
      animation: false,
      tooltip: { trigger: "axis" },
      grid: { left: 40, right: 16, top: 20, bottom: 28 },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: series.x,
      },
      yAxis: { type: "value" },
      series: [
        {
          name: `ECharts (${points.toLocaleString()} points)`,
          type: "line",
          smooth: true,
          showSymbol: points <= 200,
          sampling: points > 5000 ? "lttb" : undefined,
          data: series.y,
          areaStyle: {},
        },
      ],
    };
  }, [points]);

  return (
    <div className="h-72 w-full rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Line Chart (echarts-for-react)
        </h2>
      </div>
      <div className="h-56">
        <ReactECharts
          option={option}
          style={{ height: "100%", width: "100%" }}
          opts={{ renderer: "canvas" }}
        />
      </div>
    </div>
  );
}
