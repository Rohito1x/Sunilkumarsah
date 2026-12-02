import React from 'react';
import {
  Send,
  FileCheck2,
  GraduationCap,
  Clock,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  OFFER_STAGES,
  APPROVED_OR_ENROLLED_STAGES,
  PENDING_STAGES,
} from '../data/mockData';

export default function KpiCards({ students, onQuickFilterStatus }) {
  const totalSent = students.length;
  const offersReceived = students.filter((s) => OFFER_STAGES.has(s.status)).length;
  const unconditionalOffers = students.filter(
    (s) => OFFER_STAGES.has(s.status) && s.offerType === 'Unconditional'
  ).length;
  const conditionalOffers = Math.max(0, offersReceived - unconditionalOffers);

  const visasApprovedOrEnrolled = students.filter((s) =>
    APPROVED_OR_ENROLLED_STAGES.has(s.status)
  ).length;
  const enrolledOnly = students.filter((s) => s.status === 'Enrolled').length;
  const visaApprovedOnly = students.filter((s) => s.status === 'Visa Approved').length;

  const pendingReview = students.filter((s) => PENDING_STAGES.has(s.status)).length;
  const rejectedCount = students.filter((s) => s.status === 'Rejected').length;

  const offerConversionRate = totalSent
    ? ((offersReceived / totalSent) * 100).toFixed(1)
    : '0.0';
  const enrollmentRate = totalSent
    ? ((visasApprovedOrEnrolled / totalSent) * 100).toFixed(1)
    : '0.0';

  const cards = [
    {
      id: 'total',
      title: 'Total Students Sent',
      subtitle: 'Submitted applications',
      value: totalSent,
      metricBadge: `${rejectedCount} rejected`,
      growth: '+14.8%',
      positive: true,
      icon: Send,
      iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
      borderAccent: 'hover:border-indigo-300 dark:hover:border-indigo-500/50',
      filterValue: 'All',
    },
    {
      id: 'offers',
      title: 'Offer Letters Received',
      subtitle: `${unconditionalOffers} uncond. · ${conditionalOffers} cond.`,
      value: offersReceived,
      metricBadge: `${offerConversionRate}% conv. rate`,
      growth: '+9.4%',
      positive: true,
      icon: FileCheck2,
      iconBg: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
      borderAccent: 'hover:border-sky-300 dark:hover:border-sky-500/50',
      filterValue: 'Offer Received',
    },
    {
      id: 'enrolled',
      title: 'Visas Approved / Enrolled',
      subtitle: `${enrolledOnly} enrolled · ${visaApprovedOnly} visa granted`,
      value: visasApprovedOrEnrolled,
      metricBadge: `${enrollmentRate}% placement`,
      growth: '+18.2%',
      positive: true,
      icon: GraduationCap,
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
      borderAccent: 'hover:border-emerald-300 dark:hover:border-emerald-500/50',
      filterValue: 'Enrolled',
    },
    {
      id: 'pending',
      title: 'Pending / In-Review',
      subtitle: 'Awaiting university or visa',
      value: pendingReview,
      metricBadge: 'Active pipeline',
      growth: '-4.1%',
      positive: true, // fewer stalled pending items is positive, or show neutral amber
      isPendingCard: true,
      icon: Clock,
      iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
      borderAccent: 'hover:border-amber-300 dark:hover:border-amber-500/50',
      filterValue: 'Visa Applied',
    },
  ];

  return (
    <section id="section-overview" className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onQuickFilterStatus(card.filterValue)}
              className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#0F172A] ${card.borderAccent}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {card.title}
                  </span>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums dark:text-white">
                      {card.value}
                    </span>
                    <span
                      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                        card.isPendingCard
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                          : card.positive
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                      }`}
                    >
                      {card.isPendingCard ? (
                        <TrendingDown className="h-3 w-3" />
                      ) : (
                        <TrendingUp className="h-3 w-3" />
                      )}
                      {card.growth}
                    </span>
                  </div>
                </div>

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${card.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800/80">
                <span className="truncate text-slate-500 dark:text-slate-400">
                  {card.subtitle}
                </span>
                <span className="shrink-0 font-semibold text-indigo-600 dark:text-indigo-400">
                  {card.metricBadge}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
