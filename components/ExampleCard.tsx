"use client";

import type { ExampleData } from "@/lib/examples-data";

function parseMarkdownTable(markdown: string): {
  headers: string[];
  rows: string[][];
} {
  const lines = markdown
    .trim()
    .split("\n")
    .filter((l) => l.trim());
  const dataLines = lines.filter((l) => !/^\s*\|[-: |]+\|\s*$/.test(l));
  const parseRow = (line: string) =>
    line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
  const [headerLine, ...bodyLines] = dataLines;
  return {
    headers: parseRow(headerLine),
    rows: bodyLines.map(parseRow),
  };
}

function StatusBadge({ status }: { status: string }) {
  const lower = status.toLowerCase();
  const colorClass = lower.includes("best")
    ? "text-emerald-600"
    : lower.includes("improved")
      ? "text-sky-600"
      : lower.includes("worse")
        ? "text-rose-500"
        : "text-slate-400";
  return <span className={`font-medium ${colorClass}`}>{status}</span>;
}

export default function ExampleCard({
  domain,
  useCase,
  drafted_input,
  metric,
  experiment_rows,
  outcome,
}: ExampleData) {
  const { headers, rows } = parseMarkdownTable(drafted_input);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      {/* Domain badge */}
      <span className="inline-block text-[11px] font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-0.5 mb-3">
        {domain}
      </span>

      {/* Use case headline */}
      <p className="text-[15px] font-semibold text-on-surface leading-snug mb-5 line-clamp-2">
        {useCase}
      </p>

      {/* Example input */}
      <div className="mb-5">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2">
          Example input
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-[12px] bg-white">
            <thead>
              <tr>
                {headers.map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-2 text-slate-500 font-semibold border-b border-slate-100"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0">
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-2 text-slate-700">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* What gets tracked */}
      <div className="mb-5">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2">
          What gets tracked
        </p>
        <p className="text-[13px] text-slate-600 leading-relaxed">{metric}</p>
      </div>

      {/* Experiment results */}
      <div className="mb-5">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-2">
          Simulated run
        </p>
        <div className="rounded-xl border border-slate-100 overflow-hidden">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-4 py-2 text-slate-500 font-semibold">
                  Experiment
                </th>
                <th className="text-left px-4 py-2 text-slate-500 font-semibold">
                  Result
                </th>
                <th className="text-left px-4 py-2 text-slate-500 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {experiment_rows.map((row) => (
                <tr
                  key={row.experiment}
                  className="border-b border-slate-100 last:border-0"
                >
                  <td className="px-4 py-2 text-slate-600">{row.experiment}</td>
                  <td className="px-4 py-2 text-slate-700 font-mono">
                    {row.result}
                  </td>
                  <td className="px-4 py-2">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Outcome */}
      <div className="border-l-[3px] border-indigo-400 pl-4 py-1">
        <p className="text-[13px] text-slate-600 leading-relaxed italic">
          {outcome}
        </p>
      </div>
    </div>
  );
}
