import React, { useMemo } from 'react';
import { Building2, DollarSign, ArrowUpRight, Globe } from 'lucide-react';
import {
  PARTNER_UNIVERSITIES,
  OFFER_STAGES,
  APPROVED_OR_ENROLLED_STAGES,
} from '../data/mockData';

export default function UniversityPerformance({
  students,
  selectedUniversity,
  onSelectUniversity,
}) {
  const universityStats = useMemo(() => {
    const grouped = {};

    PARTNER_UNIVERSITIES.forEach((u) => {
      grouped[u.name] = {
        name: u.name,
        country: u.country,
        tier: u.tier,
        commissionPerStudent: u.commissionPerStudent,
        sent: 0,
        offers: 0,
        enrolled: 0,
        revenue: 0,
      };
    });

    students.forEach((s) => {
      if (!grouped[s.university]) {
        grouped[s.university] = {
          name: s.university,
          country: s.country,
          tier: 'Partner',
          commissionPerStudent: s.commission || 2500,
          sent: 0,
          offers: 0,
          enrolled: 0,
          revenue: 0,
        };
      }
      const row = grouped[s.university];
      row.sent += 1;
      if (OFFER_STAGES.has(s.status)) {
        row.offers += 1;
      }
      if (APPROVED_OR_ENROLLED_STAGES.has(s.status)) {
        row.enrolled += 1;
        row.revenue += s.commission || row.commissionPerStudent;
      }
    });

    return Object.values(grouped)
      .filter((u) => u.sent > 0)
      .map((u) => ({
        ...u,
        offerRate: u.sent ? Math.round((u.offers / u.sent) * 100) : 0,
      }))
      .sort((a, b) => b.revenue - a.revenue || b.sent - a.sent);
  }, [students]);

  const totalRevenue = universityStats.reduce((sum, u) => sum + u.revenue, 0);

  return (
    <section
      id="section-universities"
      className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white shadow-2xs dark:border-slate-800 dark:bg-[#0F172A]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
            <Building2 className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              University Performance Breakdown
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Conversion rates, enrollments & estimated partner commission revenue
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {selectedUniversity !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectUniversity('All')}
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300"
            >
              Clear Uni Filter
            </button>
          )}
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-1.5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
            <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="text-[10px] font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">
                Realized Commission
              </span>
              <div className="text-sm font-extrabold text-emerald-700 tabular-nums dark:text-emerald-300">
                ${totalRevenue.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
              <th className="px-5 py-3">University Name</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3 text-right">Students Sent</th>
              <th className="px-4 py-3">Offer Rate %</th>
              <th className="px-4 py-3 text-right">Enrolled / Visa</th>
              <th className="px-5 py-3 text-right">Commission Generated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm dark:divide-slate-800/80">
            {universityStats.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-8 text-center text-xs text-slate-400"
                >
                  No university placement records for the active filter.
                </td>
              </tr>
            ) : (
              universityStats.map((uni) => {
                const isSelected = selectedUniversity === uni.name;
                return (
                  <tr
                    key={uni.name}
                    onClick={() =>
                      onSelectUniversity(isSelected ? 'All' : uni.name)
                    }
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-indigo-50/70 dark:bg-indigo-500/10'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {uni.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
                      </div>
                      <span className="text-[11px] text-slate-400">{uni.tier}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <Globe className="h-3 w-3 text-indigo-500" />
                        {uni.country}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                      {uni.sent}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400"
                            style={{ width: `${uni.offerRate}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-700 tabular-nums dark:text-slate-300">
                          {uni.offerRate}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="inline-flex items-center justify-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 tabular-nums dark:bg-emerald-500/15 dark:text-emerald-300">
                        {uni.enrolled}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-bold text-slate-900 tabular-nums dark:text-white">
                      ${uni.revenue.toLocaleString()}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
