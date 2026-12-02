import React, { useState } from 'react';
import {
  X,
  Mail,
  Phone,
  Building2,
  Calendar,
  UserCheck,
  Users,
  MapPin,
  Cake,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Send,
  History,
  MessageSquarePlus,
} from 'lucide-react';
import { APPLICATION_STATUSES, STATUS_CONFIG } from '../data/mockData';

const PIPELINE_STEPS = [
  'Applied',
  'Offer Received',
  'Fee Paid',
  'Visa Applied',
  'Visa Approved',
  'Enrolled',
];

const DOC_STATUS_STYLES = {
  Verified: {
    icon: CheckCircle2,
    classes:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  },
  Pending: {
    icon: Clock,
    classes:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  },
  Missing: {
    icon: AlertCircle,
    classes:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  },
};

export default function StudentDetailDrawer({
  student,
  onClose,
  onStatusChange,
  onToggleDocument,
  onAddNote,
}) {
  const [noteInput, setNoteInput] = useState('');

  if (!student) return null;

  const statusInfo = STATUS_CONFIG[student.status] || STATUS_CONFIG.Applied;
  const docEntries = Object.entries(student.documents || {});
  const verifiedDocs = docEntries.filter(([, st]) => st === 'Verified').length;
  const docProgress = docEntries.length
    ? Math.round((verifiedDocs / docEntries.length) * 100)
    : 0;

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    onAddNote(student.id, noteInput.trim());
    setNoteInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5 dark:border-slate-800">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-base font-bold text-white shadow-md">
              {student.name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('')
                .toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {student.name}
                </h2>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {student.id}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {student.course} · {student.degreeLevel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close detail drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Status Control & Pipeline Stepper */}
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Application Stage
              </span>
              <select
                value={student.status}
                onChange={(e) => onStatusChange(student.id, e.target.value)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold outline-none ${statusInfo.badgeClass}`}
              >
                {APPLICATION_STATUSES.map((st) => (
                  <option
                    key={st}
                    value={st}
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white"
                  >
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {student.status === 'Rejected' ? (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Application marked as Rejected. Select another stage above to reopen.
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-6 gap-1.5">
                {PIPELINE_STEPS.map((step, idx) => {
                  const isCompleted = idx <= statusInfo.stepIndex;
                  const isCurrent = idx === statusInfo.stepIndex;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => onStatusChange(student.id, step)}
                      title={`Set stage to ${step}`}
                      className="group flex flex-col items-center text-center"
                    >
                      <div
                        className={`h-2 w-full rounded-full transition-all ${
                          isCompleted
                            ? isCurrent
                              ? 'bg-indigo-600 ring-2 ring-indigo-500/30 dark:bg-indigo-400'
                              : 'bg-emerald-500'
                            : 'bg-slate-200 group-hover:bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                      <span
                        className={`mt-1.5 text-[9.5px] leading-tight font-semibold ${
                          isCurrent
                            ? 'text-indigo-600 dark:text-indigo-400'
                            : isCompleted
                            ? 'text-slate-700 dark:text-slate-300'
                            : 'text-slate-400'
                        }`}
                      >
                        {step.replace(' Received', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Profile Details Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <Users className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Father Name</div>
                <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                  {student.fatherName || '—'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <Users className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Mother Name</div>
                <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                  {student.motherName || '—'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <Cake className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Date of Birth</div>
                <div className="text-xs font-medium text-slate-800 tabular-nums dark:text-slate-200">
                  {student.dateOfBirth || '—'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <Phone className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Mobile Number</div>
                <div className="truncate text-xs font-medium text-slate-800 tabular-nums dark:text-slate-200">
                  {student.phone}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <Mail className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Email ID</div>
                <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                  {student.email}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <Calendar className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Session / Intake</div>
                <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  {student.intake} ({student.intakeMonth})
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 sm:col-span-2 dark:border-slate-800 dark:bg-slate-900/40">
              <MapPin className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Address</div>
                <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                  {student.address || '—'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <Building2 className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">
                  University / College
                </div>
                <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {student.university} ({student.country})
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <UserCheck className="h-4 w-4 shrink-0 text-indigo-500" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">
                  Counselor & Commission
                </div>
                <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                  {student.counselor} ·{' '}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ${(student.commission || 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Document Checklist */}
          <div className="rounded-2xl border border-slate-200/90 p-4 dark:border-slate-800">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-indigo-500" />
                <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                  Document Verification Checklist
                </h3>
              </div>
              <span className="text-xs font-bold text-indigo-600 tabular-nums dark:text-indigo-400">
                {verifiedDocs}/{docEntries.length} ({docProgress}%)
              </span>
            </div>

            <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${docProgress}%` }}
              />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {docEntries.map(([docName, docState]) => {
                const style = DOC_STATUS_STYLES[docState] || DOC_STATUS_STYLES.Pending;
                const DocIcon = style.icon;
                return (
                  <button
                    key={docName}
                    type="button"
                    onClick={() => onToggleDocument(student.id, docName)}
                    title="Click to cycle status (Verified / Pending / Missing)"
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-left transition-colors hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-indigo-500/40"
                  >
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {docName}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${style.classes}`}
                    >
                      <DocIcon className="h-3 w-3" />
                      {docState}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[10px] text-slate-400">
              Tip: Click any document item to cycle its verification state.
            </p>
          </div>

          {/* Application Timeline */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <History className="h-4 w-4 text-indigo-500" />
              <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                Application Timeline
              </h3>
            </div>

            <div className="relative space-y-4 pl-5 before:absolute before:top-1.5 before:bottom-1.5 before:left-1.5 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {(student.timeline || []).map((item, idx) => (
                <div key={`${item.date}-${idx}`} className="relative">
                  <span className="absolute top-1 -left-[19px] h-2.5 w-2.5 rounded-full border-2 border-white bg-indigo-600 dark:border-[#0F172A] dark:bg-indigo-400" />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{item.date}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Counselor Notes */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <MessageSquarePlus className="h-4 w-4 text-indigo-500" />
              <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                Counselor Notes
              </h3>
            </div>

            <div className="space-y-2.5">
              {(student.notes || []).length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 p-3 text-center text-xs text-slate-400 dark:border-slate-800">
                  No counselor notes recorded yet.
                </div>
              ) : (
                student.notes.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-700 dark:text-slate-200">
                        {n.author}
                      </span>
                      <span className="font-mono text-slate-400">{n.date}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{n.text}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleNoteSubmit} className="mt-3 flex gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add follow-up or visa update note..."
                className="h-9 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1 rounded-xl bg-indigo-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
              >
                <Send className="h-3.5 w-3.5" />
                Add
              </button>
            </form>
          </div>
        </div>
      </aside>
    </div>
  );
}
