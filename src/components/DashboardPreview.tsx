const rows = [
  ["Budget vs Actual", "+14%", "Forecast accuracy"],
  ["Reporting Cycle", "-70%", "Monthly close support"],
  ["KPI Dashboards", "4", "Executive dashboards"],
  ["Data Validation", "2M+", "Records reviewed"]
];

export function DashboardPreview() {
  return (
    <div className="relative">
      <div className="rounded-lg border border-white/[0.12] bg-white/10 p-4 shadow-glow backdrop-blur">
        <div className="rounded-lg border border-white/10 bg-ink/[0.88] p-5">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-mint">Finance Analytics Console</p>
              <h2 className="mt-2 text-xl font-semibold">FP&A Performance View</h2>
            </div>
            <div className="rounded-md bg-signal px-3 py-1 text-xs font-semibold text-ink">Live KPI</div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {rows.map(([label, value, caption]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/[0.07] p-4">
                <p className="text-sm text-slate-300">{label}</p>
                <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
                <p className="mt-1 text-xs text-slate-400">{caption}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.07] p-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-slate-300">Revenue and cost trend</span>
              <span className="text-mint">SQL + Power BI</span>
            </div>
            <div className="flex h-44 items-end gap-2">
              {[46, 62, 55, 70, 66, 82, 74, 88, 78, 92, 85, 96].map((height, index) => (
                <div key={index} className="flex flex-1 flex-col justify-end gap-2">
                  <div
                    className="rounded-t-sm bg-gradient-to-t from-signal to-mint"
                    style={{ height: `${height}%` }}
                    aria-hidden
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-2 text-sm text-slate-300">
            <div className="flex justify-between rounded-md bg-white/[0.07] px-3 py-2">
              <span>Variance review</span>
              <span className="text-mint">Budget vs actual</span>
            </div>
            <div className="flex justify-between rounded-md bg-white/[0.07] px-3 py-2">
              <span>Data source</span>
              <span className="text-mint">Snowflake + AWS S3</span>
            </div>
            <div className="flex justify-between rounded-md bg-white/[0.07] px-3 py-2">
              <span>Audience</span>
              <span className="text-mint">Finance leadership</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
