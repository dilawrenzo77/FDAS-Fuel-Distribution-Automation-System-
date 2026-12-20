// // components/PinBarChart.tsx
// "use client";

// import React from "react";

// export type PinSeries = {
//   key: string;
//   color: string;
// };

// export type PinGroup = {
//   label: string;
//   values: number[];
// };

// export type PinBarChartProps = {
//   title?: string;
//   subtitle?: string;
//   series?: PinSeries[];
//   data?: PinGroup[];
//   maxValue?: number;
//   height?: number; // plot height in px (desktop)
//   className?: string;
// };

// const DEFAULT_SERIES: PinSeries[] = [
//   { key: "Diesel", color: "#687EFF" },
//   { key: "Octane", color: "#8E1EA2" },
//   { key: "JetA", color: "#FF9A00" },
//   { key: "Petrol", color: "#08CB00" },
//   { key: "Kerosene", color: "#8FA28A" },
// ];

// const DEFAULT_DATA: PinGroup[] = [
//   { label: "Jan", values: [72, 48, 85, 60, 38] },
//   { label: "Feb", values: [55, 70, 45, 80, 52] },
//   { label: "Mar", values: [88, 52, 65, 42, 74] },
//   { label: "Apr", values: [40, 85, 58, 68, 46] },
//   { label: "May", values: [66, 44, 78, 50, 82] },
//   { label: "Jun", values: [50, 62, 42, 88, 58] },
// ];

// export function PinBarChart({
//   title = "Fuel Volume by Month",
//   subtitle = "YTD 2026",
//   series = DEFAULT_SERIES,
//   data = DEFAULT_DATA,
//   maxValue = 100,
//   height = 224,
//   className = "",
// }: PinBarChartProps) {
//   const ticks = [1, 0.75, 0.5, 0.25, 0];

//   return (
//     <div
//       className={`w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 ${className}`}
//     >
//       {/* Header */}
//       {/* <div className="mb-4 flex items-baseline justify-between gap-2">
//         <h3 className="truncate text-sm font-semibold text-gray-800 sm:text-base">
//           {title}
//         </h3>
//         {subtitle && (
//           <span className="shrink-0 text-[10px] text-gray-400 sm:text-xs">
//             {subtitle}
//           </span>
//         )}
//       </div> */}

//       {/* Chart area */}
//       <div className="flex items-stretch gap-2 sm:gap-4">
//         {/* Y-axis */}
//         <div className="flex w-7 shrink-0 flex-col justify-between py-1 text-right text-[9px] text-gray-400 sm:w-8 sm:text-[10px]">
//           {ticks.map((t) => (
//             <span key={t}>{Math.round(maxValue * t)}</span>
//           ))}
//         </div>

//         {/* Plot */}
//         <div className="relative min-w-0 flex-1">
//           {/* Gridlines */}
//           <div className="absolute inset-0 flex flex-col justify-between">
//             {ticks.map((t) => (
//               <div key={t} className="h-px w-full bg-gray-100" />
//             ))}
//           </div>

//           {/* Groups — gap between the 6 x-axis groups */}
//           <div
//             className="relative flex items-end gap-3 sm:gap-5 lg:gap-6"
//             style={{ height }}
//           >
//             {data.map((group) => (
//               <div
//                 key={group.label}
//                 className="flex h-full min-w-0 flex-1 flex-col items-center"
//               >
//                 {/* 5 pins inside the group */}
//                 <div className="flex h-full w-full items-end justify-center gap-0.5 sm:gap-1">
//                   {group.values.map((val, idx) => {
//                     const s = series[idx];
//                     if (!s) return null;
//                     const pct = Math.min((val / maxValue) * 100, 100);
//                     return (
//                       <div
//                         key={s.key}
//                         className="flex h-full min-w-0 flex-1 items-end"
//                       >
//                         <div
//                           className="w-full rounded-t-full transition-opacity hover:opacity-80"
//                           style={{
//                             height: `${pct}%`,
//                             backgroundColor: s.color,
//                             borderRadius: "9999px 9999px 4px 4px",
//                           }}
//                           title={`${s.key}: ${val}`}
//                         />
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* X-axis labels — aligned to the same groups */}
//           <div className="mt-2 flex gap-3 sm:gap-5 lg:gap-6">
//             {data.map((g) => (
//               <div
//                 key={g.label}
//                 className="min-w-0 flex-1 truncate text-center text-[10px] font-medium text-gray-500 sm:text-[11px]"
//               >
//                 {g.label}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Legend — wraps on small screens */}
//       <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:mt-6 sm:gap-x-5">
//         {series.map((s) => (
//           <div key={s.key} className="flex items-center gap-1.5">
//             <span
//               className="h-1 w-1 shrink-0 rounded-full sm:h-2 sm:w-2"
//               style={{ backgroundColor: s.color }}
//             />
//             <span className="text-[0.6rem] text-gray-600">
//               {s.key}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default PinBarChart;


// components/PinBarChart.tsx
"use client";

import React from "react";

export type PinSeries = {
  key: string;
  color: string;
};

export type PinGroup = {
  label: string;
  values: number[];
};

export type PinBarChartProps = {
  title?: string;
  subtitle?: string;
  series?: PinSeries[];
  data?: PinGroup[];
  maxValue?: number;
  /**
   * Optional minimum height (px) for the bar plot area.
   * Keeps bars readable in very short containers.
   * Omit to let the chart shrink freely.
   */
  minPlotHeight?: number;
  className?: string;
};

const DEFAULT_SERIES: PinSeries[] = [
  { key: "Diesel", color: "#687EFF" },
  { key: "Octane", color: "#8E1EA2" },
  { key: "JetA", color: "#FF9A00" },
  { key: "Petrol", color: "#08CB00" },
  { key: "Kerosene", color: "#8FA28A" },
];

const DEFAULT_DATA: PinGroup[] = [
  { label: "Jan", values: [72, 48, 85, 60, 38] },
  { label: "Feb", values: [55, 70, 45, 80, 52] },
  { label: "Mar", values: [88, 52, 65, 42, 74] },
  { label: "Apr", values: [40, 85, 58, 68, 46] },
  { label: "May", values: [66, 44, 78, 50, 82] },
  { label: "Jun", values: [50, 62, 42, 88, 58] },
];

export function PinBarChart({
  series = DEFAULT_SERIES,
  data = DEFAULT_DATA,
  maxValue = 100,
  minPlotHeight,
  className = "",
}: PinBarChartProps) {
  const ticks = [1, 0.75, 0.5, 0.25, 0];

  return (
    <div
      className={`flex h-full w-full flex-col rounded-2xl bg-white p-2 shadow-sm sm:p-3 ${className}`}
    >

      {/* Chart area — fills remaining height of the card */}
      <div className="flex min-h-0 flex-1 items-stretch gap-2 sm:gap-4">
        {/* Y-axis */}
        <div className="flex w-7 shrink-0 flex-col justify-between py-1 text-right text-[9px] text-gray-400 sm:w-8 sm:text-[10px]">
          {ticks.map((t) => (
            <span key={t}>{Math.round(maxValue * t)}</span>
          ))}
        </div>

        {/* Plot */}
        <div
          className="relative flex min-h-0 min-w-0 flex-1 flex-col"
          style={minPlotHeight ? { minHeight: minPlotHeight } : undefined}
        >
          {/* Gridlines */}
          <div className="absolute inset-0 flex flex-col justify-between">
            {ticks.map((t) => (
              <div key={t} className="h-px w-full bg-gray-100" />
            ))}
          </div>

          {/* Bars — flex-1, responsive, no fixed height */}
          <div className="relative flex min-h-0 flex-1 items-end gap-3 sm:gap-5 lg:gap-6">
            {data.map((group) => (
              <div
                key={group.label}
                className="flex h-full min-w-0 flex-1 flex-col items-center"
              >
                {/* 5 pins inside the group */}
                <div className="flex h-full w-full items-end justify-center gap-0.5 sm:gap-1">
                  {group.values.map((val, idx) => {
                    const s = series[idx];
                    if (!s) return null;
                    const pct = Math.min((val / maxValue) * 100, 100);
                    return (
                      <div
                        key={s.key}
                        className="flex h-full min-w-0 flex-1 items-end"
                      >
                        <div
                          className="w-full rounded-t-full transition-opacity hover:opacity-80"
                          style={{
                            height: `${pct}%`,
                            backgroundColor: s.color,
                            borderRadius: "9999px 9999px 4px 4px",
                          }}
                          title={`${s.key}: ${val}`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* X-axis labels — fixed height, never shrinks */}
          <div className="mt-1 flex shrink-0 gap-3 sm:gap-5 lg:gap-6">
            {data.map((g) => (
              <div
                key={g.label}
                className="min-w-0 flex-1 truncate text-center text-[9px] font-medium text-gray-500 sm:text-[10px]"
              >
                {g.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend — fixed height, never shrinks */}
      <div className="mt-1 flex shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:mt-2 sm:gap-x-4 sm:gap-y-1.5">
        {series.map((s) => (
          <div key={s.key} className="flex items-center gap-1">
            <span
              className="h-1 w-1 shrink-0 rounded-full sm:h-1.5 sm:w-1.5"
              style={{ backgroundColor: s.color }}
            />
            <span className="text-[0.55rem] text-gray-600 sm:text-[0.6rem]">
              {s.key}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PinBarChart;