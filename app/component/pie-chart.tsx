// components/FuelDonutChart.tsx
"use client";

import React from "react";

export type DonutSlice = {
  key: string;
  color: string;
  /** Volume in liters (used for the side table) */
  volume: number;
  /** Percentage value (0–100) */
  percent: number;
};

export type FuelDonutChartProps = {
  title?: string;
  subtitle?: string;
  centerValue?: string;
  centerLabel?: string;
  data?: DonutSlice[];
  /** Donut diameter in px (desktop). Shrinks to fit parent. */
  size?: number;
  thickness?: number;
  footer?: React.ReactNode;
  className?: string;
};

const DEFAULT_DATA: DonutSlice[] = [
  { key: "Diesel",   color: "#687EFF", volume: 1_108_500, percent: 41 },
  { key: "Octane",   color: "#8E1EA2", volume:   578_400, percent: 24 },
  { key: "JetA",     color: "#FF9A00", volume:   337_400, percent: 14 },
  { key: "Petrol",   color: "#08CB00", volume:   265_500, percent: 11 },
  { key: "Kerosene", color: "#8FA28A", volume:   120_500, percent: 10 },
];

/** Format a number with thousands separators */
function formatVolume(n: number): string {
  return n.toLocaleString("en-US");
}

export function FuelDonutChart({
  title = "Fuel Distribution",
  subtitle = "YTD 2026",
  centerValue = "2.14M",
  centerLabel = "Liters",
  data = DEFAULT_DATA,
  size = 160,
  thickness = 0.2,
  footer,
  className = "",
}: FuelDonutChartProps) {
  const totalPercent = React.useMemo(
    () => data.reduce((sum, d) => sum + d.percent, 0),
    [data]
  );

  const R = 50;
  const circumference = 2 * Math.PI * R;
  const ringWidth = R * thickness;

  let offset = 0;
  const segments = data.map((slice) => {
    const fraction = totalPercent > 0 ? slice.percent / totalPercent : 0;
    const length = fraction * circumference;
    const seg = {
      ...slice,
      dashArray: `${length} ${circumference - length}`,
      dashOffset: -offset,
    };
    offset += length;
    return seg;
  });

  return (
    <div
      className={`flex h-full w-full flex-col rounded-2xl bg-white p-3 sm:p-4 ${className}`}
    >
      {/* {(title || subtitle) && (
        <div className="mb-2 flex shrink-0 items-start justify-between gap-2">
          {title && (
            <h3 className="truncate text-sm font-semibold text-gray-800">
              {title}
            </h3>
          )}
          {subtitle && (
            <span className="shrink-0 text-[10px] text-gray-400">
              {subtitle}
            </span>
          )}
        </div>
      )} */}

      {/* Main row: donut on the left, table legend on the right */}
      <div className="flex min-h-0 flex-1 items-center gap-3 sm:gap-4">
        {/* ── Donut ── */}
        <div
          className="relative aspect-square shrink-0"
          style={{ width: size, maxWidth: "45%", maxHeight: "100%" }}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full -rotate-90"
            aria-label="Fuel distribution donut chart"
          >
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke="#f3f4f6"
              strokeWidth={ringWidth}
            />
            {segments.map((seg) => (
              <circle
                key={seg.key}
                cx="60"
                cy="60"
                r={R}
                fill="none"
                stroke={seg.color}
                strokeWidth={ringWidth}
                strokeDasharray={seg.dashArray}
                strokeDashoffset={seg.dashOffset}
                strokeLinecap="butt"
                className="transition-opacity hover:opacity-80"
              >
                <title>{`${seg.key}: ${formatVolume(seg.volume)} L (${seg.percent}%)`}</title>
              </circle>
            ))}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-sm font-bold text-gray-800 sm:text-base">
              {centerValue}
            </span>
            <span className="text-[9px] text-gray-400 sm:text-[10px]">
              {centerLabel}
            </span>
          </div>
        </div>

        {/* ── Table legend (side) ── */}
        <div className="min-h-0 flex-1 overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-2 text-[10px] sm:gap-x-3 sm:text-[11px]">
            {/* Header row */}
            {/* <div className="pb-1 text-[9px] font-medium uppercase tracking-wide text-gray-400">
              Fuel
            </div>
            <div className="pb-1 text-right text-[9px] font-medium uppercase tracking-wide text-gray-400">
              Volume (L)
            </div>
            <div className="pb-1 text-right text-[9px] font-medium uppercase tracking-wide text-gray-400">
              %
            </div> */}

            {/* Data rows */}
            {data.map((d) => (
              <React.Fragment key={d.key}>
                <div className="flex min-w-0 items-center gap-2 py-2">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: d.color }}
                  />
                  <span className="truncate font-medium text-gray-700">
                    {d.key}
                  </span>
                </div>
                <div className="py-0.5 text-right tabular-nums text-gray-600">
                  {formatVolume(d.volume)}
                </div>
                <div className="py-0.5 text-right tabular-nums text-gray-500">
                  {d.percent}%
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {footer && (
        <div className="mt-2 shrink-0 text-[10px] text-gray-500">{footer}</div>
      )}
    </div>
  );
}

export default FuelDonutChart;