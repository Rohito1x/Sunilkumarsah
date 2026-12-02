import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { BarChart2, TrendingUp, Globe2, Building2 } from 'lucide-react';
import {
  MONTHS_12,
  OFFER_STAGES,
  APPROVED_OR_ENROLLED_STAGES,
  COUNTRY_META,
} from '../data/mockData';

const UNI_COLORS = [
  '#4F46E5',
  '#0EA5E9',
  '#10B981',
  '#F59E0B',
  '#8B5CF6',
  '#EC4899',
  '#14B8A6',
];

function CustomBarTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 p-3 text-xs shadow-lg backdrop-blur-xs dark:border-slate-700 dark:bg-slate-900/95">
      <div className="mb-1.5 font-bold text-slate-900 dark:text-white">{label} 2026</div>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-bold text-slate-900 tabular-nums dark:text-white">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomDonutTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-lg backdrop-blur-xs dark:border-slate-700 dark:bg-slate-900/95">
      <div className="font-bold text-slate-900 dark:text-white">{item.name}</div>
      <div className="mt-0.5 text-slate-600 dark:text-slate-300">
        Students: <span className="font-bold tabular-nums">{item.value}</span> ({item.payload.pct}%)
      </div>
    </div>
  );
}

export default function AnalyticsCharts({
  students,
  darkMode,
  onFilterCountry,
  onFilterUniversity,
}) {
  const [funnelType, setFunnelType] = useState('bar'); // 'bar' | 'line'
  const [distView, setDistView] = useState('country'); // 'country' | 'university'

  // Monthly funnel data calculated directly from current students
  const monthlyData = useMemo(() => {
    const map = {};
    MONTHS_12.forEach((m) => {
      map[m] = { month: m, applications: 0, offers: 0, enrolled: 0 };
    });
    students.forEach((s) => {
      const m = map[s.submittedMonth] ? s.submittedMonth : 'Dec';
      map[m].applications += 1;
      if (OFFER_STAGES.has(s.status)) map[m].offers += 1;
      if (APPROVED_OR_ENROLLED_STAGES.has(s.status)) map[m].enrolled += 1;
    });
    return MONTHS_12.map((m) => map[m]);
  }, [students]);

  // Distribution by Country or University
  const distributionData = useMemo(() => {
    const counts = {};
    students.forEach((s) => {
      const key = distView === 'country' ? s.country : s.university;
      counts[key] = (counts[key] || 0) + 1;
    });
    const total = students.length || 1;
    return Object.entries(counts)
      .map(([name, value], idx) => ({
        name,
        value,
        pct: Math.round((value / total) * 100),
        color:
          distView === 'country'
            ? COUNTRY_META[name]?.color || UNI_COLORS[idx % UNI_COLORS.length]
            : UNI_COLORS[idx % UNI_COLORS.length],
      }))
      .sort((a, b) => b.value - a.value);
  }, [students, distView]);

  const gridStroke = darkMode ? '#1E293B' : '#F1F5F9';
  const tickFill = darkMode ? '#94A3B8' : '#64748B';

  return (
    <section id="section-analytics" className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Chart: 12-Month Placement Funnel (7 cols) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-7 dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Student Placement Funnel
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                12-month progression: Applications Sent vs. Offers vs. Approved/Enrolled
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setFunnelType('bar')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  funnelType === 'bar'
                    ? 'bg-white text-indigo-600 shadow-2xs dark:bg-slate-800 dark:text-indigo-400'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <BarChart2 className="h-3.5 w-3.5" />
                Bar
              </button>
              <button
                type="button"
                onClick={() => setFunnelType('line')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  funnelType === 'line'
                    ? 'bg-white text-indigo-600 shadow-2xs dark:bg-slate-800 dark:text-indigo-400'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <TrendingUp className="h-3.5 w-3.5" />
                Trend
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {funnelType === 'bar' ? (
                <BarChart data={monthlyData} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickFill, fontSize: 11, fontWeight: 500 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickFill, fontSize: 11 }}
                  />
                  <Tooltip content={<CustomBarTooltip />} cursor={{ fill: darkMode ? '#1E293B' : '#F8FAFC' }} />
                  <Bar
                    dataKey="applications"
                    name="Applications Sent"
                    fill="#4F46E5"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={18}
                  />
                  <Bar
                    dataKey="offers"
                    name="Offers Received"
                    fill="#0EA5E9"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={18}
                  />
                  <Bar
                    dataKey="enrolled"
                    name="Approved / Enrolled"
                    fill="#10B981"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={18}
                  />
                </BarChart>
              ) : (
                <AreaChart data={monthlyData} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradOffers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradEnrolled" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickFill, fontSize: 11, fontWeight: 500 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickFill, fontSize: 11 }}
                  />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    name="Applications Sent"
                    stroke="#4F46E5"
                    strokeWidth={2.2}
                    fillOpacity={1}
                    fill="url(#gradApps)"
                  />
                  <Area
                    type="monotone"
                    dataKey="offers"
                    name="Offers Received"
                    stroke="#0EA5E9"
                    strokeWidth={2.2}
                    fillOpacity={1}
                    fill="url(#gradOffers)"
                  />
                  <Area
                    type="monotone"
                    dataKey="enrolled"
                    name="Approved / Enrolled"
                    stroke="#10B981"
                    strokeWidth={2.2}
                    fillOpacity={1}
                    fill="url(#gradEnrolled)"
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Inline Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-5 border-t border-slate-100 pt-3 text-xs dark:border-slate-800/80">
            <span className="flex items-center gap-2 font-medium text-slate-600 dark:text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5]" />
              Applications Sent
            </span>
            <span className="flex items-center gap-2 font-medium text-slate-600 dark:text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0EA5E9]" />
              Offers Received
            </span>
            <span className="flex items-center gap-2 font-medium text-slate-600 dark:text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
              Approved / Enrolled
            </span>
          </div>
        </div>

        {/* Right Chart: Destination Country / University Distribution (5 cols) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-5 dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Placement Distribution
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Click a segment to filter table
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setDistView('country')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  distView === 'country'
                    ? 'bg-white text-indigo-600 shadow-2xs dark:bg-slate-800 dark:text-indigo-400'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Globe2 className="h-3.5 w-3.5" />
                Country
              </button>
              <button
                type="button"
                onClick={() => setDistView('university')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  distView === 'university'
                    ? 'bg-white text-indigo-600 shadow-2xs dark:bg-slate-800 dark:text-indigo-400'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                University
              </button>
            </div>
          </div>

          {distributionData.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-xs text-slate-400">
              No student data matches the current filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
              <div className="relative h-56 sm:col-span-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={78}
                      paddingAngle={3}
                      dataKey="value"
                      onClick={(entry) => {
                        if (distView === 'country') {
                          onFilterCountry(entry.name);
                        } else {
                          onFilterUniversity(entry.name);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {distributionData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={entry.color}
                          stroke={darkMode ? '#0F172A' : '#FFFFFF'}
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomDonutTooltip />} />
                  </PieChart>
                </ResponsiveContainer>

                {/* Donut Center Readout */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                    {students.length}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Students
                  </span>
                </div>
              </div>

              {/* Clean Interactive Legend List */}
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1 sm:col-span-6">
                {distributionData.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() =>
                      distView === 'country'
                        ? onFilterCountry(item.name)
                        : onFilterUniversity(item.name)
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-left transition-colors hover:border-indigo-200 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {item.name}
                      </span>
                    </div>
                    <div className="ml-2 flex shrink-0 items-center gap-1.5 text-xs tabular-nums">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {item.value}
                      </span>
                      <span className="text-[11px] text-slate-400">({item.pct}%)</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
