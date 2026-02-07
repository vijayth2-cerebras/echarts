import Link from "next/link";

import { EChartsLineChart } from "@/components/EChartsLineChart";

export default function EChartsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">ECharts</h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Line chart rendered with <code>echarts-for-react</code>.
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-blue-700 hover:underline dark:text-blue-400"
          >
            Back home
          </Link>
        </header>

        <section className="max-w-3xl space-y-6">
          {Array.from({ length: 10 }, (_, i) => (
            <EChartsLineChart key={i} points={100_000} />
          ))}
        </section>
      </main>
    </div>
  );
}
