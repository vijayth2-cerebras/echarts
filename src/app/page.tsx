import { ChartJsLineChart } from "@/components/ChartJsLineChart";
import { EChartsLineChart } from "@/components/EChartsLineChart";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            Charts: Chart.js + ECharts
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Two line charts rendered with different libraries.
          </p>
        </header>

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/chartjs"
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="text-sm font-semibold">Chart.js</div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              View the <code>react-chartjs-2</code> line chart
            </div>
          </Link>
          <Link
            href="/echarts"
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="text-sm font-semibold">ECharts</div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              View the <code>echarts-for-react</code> line chart
            </div>
          </Link>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ChartJsLineChart points={10} />
          <EChartsLineChart points={10} />
        </section>
      </main>
    </div>
  );
}
