// components/FuelBarList.tsx
"use client";

import React from "react";

export type BarListItem = {
  key: string;
  color: string;
  value: number;
};

export type FuelBarListProps = {
  title?: string;
  subtitle?: string;
  /** Unit suffix shown next to values */
  unit?: string;
  data?: BarListItem[];
  /** Optional value formatter. Defaults to `toLocaleString`. */
  formatValue?: (n: number) => string;
  className?: string;
};

const DEFAULT_DATA: BarListItem[] = [
  { key: "Diesel",   color: "#687EFF", value: 1_108_000 },
  { key: "Octane",   color: "#8E1EA2", value:   578_400 },
  { key: "JetA",     color: "#FF9A00", value:   337_400 },
  { key: "Petrol",   color: "#08CB00", value:   265_100 },
  { key: "Kerosene", color: "#8FA28A", value:   120_500 },
];

const defaultFormat = (n: number) => n.toLocaleString("en-US");

export function FuelBarList({
  title = "Fuel Volume Breakdown",
  subtitle = "YTD 2026",
  unit = "L",
  data = DEFAULT_DATA,
  formatValue = defaultFormat,
  className = "",
}: FuelBarListProps) {
  const max = React.useMemo(
    () => Math.max(...data.map((d) => d.value), 1),
    [data]
  );
  const total = React.useMemo(
    () => data.reduce((sum, d) => sum + d.value, 0),
    [data]
  );

  return (
    <div
      className={`flex h-full w-full flex-col bg-white p-3 shadow-sm sm:p-4 ${className}`}
    >

      {/* Rows — fill available height */}
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2 sm:gap-3">
        {data.map((item) => {
            const pct = (item.value / max) * 100;
            const share = total > 0 ? (item.value / total) * 100 : 0;

            return (
                <div key={item.key} className="flex min-h-0 flex-1 items-center gap-2">
                {/* Label + dot */}
                <div className="flex w-20 shrink-0 items-center gap-1.5 text-[10px] sm:w-24 sm:text-[11px]">
                    <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full sm:h-2 sm:w-2"
                    style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate font-medium text-gray-700">{item.key}</span>
                </div>

                {/* Bar track */}
                <div className="relative h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-gray-100 sm:h-1.5">
                    <div
                    className="h-full rounded-full transition-all hover:opacity-80"
                    style={{
                        width: `${pct}%`,
                        backgroundColor: item.color,
                        borderRadius: "9999px",
                    }}
                    title={`${item.key}: ${formatValue(item.value)} ${unit} (${share.toFixed(1)}%)`}
                    />
                </div>

                {/* Value at the end */}
                <div className="flex shrink-0 items-center gap-2 tabular-nums text-[10px] sm:text-[11px]">
                    <span className="font-medium text-gray-700">
                    {formatValue(item.value)}
                    </span>
                </div>
                </div>
            );
            })}
      </div>
      
    </div>
  );
}

export default FuelBarList;