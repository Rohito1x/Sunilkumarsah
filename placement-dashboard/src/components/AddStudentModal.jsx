import React, { useState } from 'react';
import { X, UserPlus, Building2, BookOpen, Calendar, UserCheck } from 'lucide-react';
import {
  PARTNER_UNIVERSITIES,
  COUNSELORS,
  INTAKES,
  DEGREE_LEVELS,
  COUNTRIES,
  APPLICATION_STATUSES,
  MONTHS_12,
  OFFER_STAGES,
} from '../data/mockData';

const INTAKE_MONTH_MAP = {
  'Fall 2026': 'Sep 2026',
  'Spring 2027': 'Jan 2027',
  'Summer 2027': 'May 2027',
};

export default function AddStudentModal({ isOpen, onClose, onAddStudent }) {
  const [form, setForm] = useState({
    name: '',
    fatherName: '',
    motherName: '',
    dateOfBirth: '',
    email: '',
    phone: '',
    address: '',
    passportNo: '',
    university: PARTNER_UNIVERSITIES[0].name,
    country: PARTNER_UNIVERSITIES[0].country,
    course: '',
    degreeLevel: "Master's",
    intake: 'Fall 2026',
    counselor: COUNSELORS[0],
    status: 'Applied',
    note: '',
  });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleUniversityChange = (uniName) => {
    const match = PARTNER_UNIVERSITIES.find((u) => u.name === uniName);
    setForm((prev) => ({
      ...prev,
      university: uniName,
      country: match ? match.country : prev.country,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.course.trim() || !form.university.trim()) {
      setError('Please enter Name, Mobile Number, Email ID, Course, and University/College Name.');
      return;
    }

    const matchUni = PARTNER_UNIVERSITIES.find((u) => u.name === form.university);
    const today = new Date().toISOString().slice(0, 10);
    const currentMonth = MONTHS_12[new Date().getMonth()] || 'Dec';
    const hasOffer = OFFER_STAGES.has(form.status);

    const newStudent = {
      id: `VP-2026-${Math.floor(200 + Math.random() * 799)}`,
      name: form.name.trim(),
      fatherName: form.fatherName.trim(),
      motherName: form.motherName.trim(),
      dateOfBirth: form.dateOfBirth,
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      passportNo: form.passportNo.trim().toUpperCase() || `PA${Math.floor(1000000 + Math.random() * 8999999)}`,
      university: form.university.trim(),
      country: form.country,
      course: form.course.trim(),
      degreeLevel: form.degreeLevel,
      intake: form.intake.trim() || 'Fall 2026',
      intakeMonth: INTAKE_MONTH_MAP[form.intake] || form.intake.trim() || 'Sep 2026',
      submittedMonth: currentMonth,
      counselor: form.counselor,
      status: form.status,
      offerType: hasOffer ? 'Unconditional' : null,
      commission: form.status === 'Rejected' ? 0 : matchUni ? matchUni.commissionPerStudent : 2800,
      lastUpdated: today,
      documents: {
        Transcripts: 'Verified',
        Passport: form.passportNo.trim() ? 'Verified' : 'Pending',
        SOP: 'Pending',
        'Offer Letter': hasOffer ? 'Verified' : 'Missing',
        Visa:
          form.status === 'Visa Approved' || form.status === 'Enrolled'
            ? 'Verified'
            : form.status === 'Visa Applied'
            ? 'Pending'
            : 'Missing',
      },
      timeline: [
        {
          date: today,
          title: `Application Logged (${form.status})`,
          detail: `Created by ${form.counselor} for ${form.university} (${form.intake}).`,
          status: form.status,
        },
      ],
      notes: form.note.trim()
        ? [
            {
              id: `note-${Date.now()}`,
              author: form.counselor,
              date: today,
              text: form.note.trim(),
            },
          ]
        : [],
    };

    onAddStudent(newStudent);
    setForm({
      name: '',
      fatherName: '',
      motherName: '',
      dateOfBirth: '',
      email: '',
      phone: '',
      address: '',
      passportNo: '',
      university: PARTNER_UNIVERSITIES[0].name,
      country: PARTNER_UNIVERSITIES[0].country,
      course: '',
      degreeLevel: "Master's",
      intake: 'Fall 2026',
      counselor: COUNSELORS[0],
      status: 'Applied',
      note: '',
    });
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-xs dark:border-slate-800 dark:bg-[#0F172A]/95">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <UserPlus className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Add New Student Application
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Log a new university application to track live placement progress
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300">
              {error}
            </div>
          )}

          {/* Student Info */}
          <div>
            <div className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              <UserCheck className="h-3.5 w-3.5 text-indigo-500" />
              Student Information
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Aayushma Karki"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  required
                  value={form.dateOfBirth}
                  onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Father Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.fatherName}
                  onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
                  placeholder="e.g. Ramesh Karki"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Mother Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.motherName}
                  onChange={(e) => setForm({ ...form, motherName: e.target.value })}
                  placeholder="e.g. Sita Karki"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+977 98XXXXXXXX"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Email ID *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="student@email.com"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Address *
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="e.g. Biratnagar-09, Morang, Koshi Province"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Passport / National ID (Optional)
                </label>
                <input
                  type="text"
                  value={form.passportNo}
                  onChange={(e) => setForm({ ...form, passportNo: e.target.value })}
                  placeholder="e.g. PA9281740"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 text-sm text-slate-900 uppercase outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Academic Placement */}
          <div>
            <div className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              <Building2 className="h-3.5 w-3.5 text-indigo-500" />
              Course, Session &amp; University / College
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  University / College Name *
                </label>
                <input
                  type="text"
                  list="reactUniOptions"
                  required
                  value={form.university}
                  onChange={(e) => handleUniversityChange(e.target.value)}
                  placeholder="Select or type university/college..."
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <datalist id="reactUniOptions">
                  {PARTNER_UNIVERSITIES.map((u) => (
                    <option key={u.id} value={u.name}>
                      {u.country}
                    </option>
                  ))}
                </datalist>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Destination Country *
                </label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Course / Program *
                </label>
                <div className="relative">
                  <BookOpen className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                    placeholder="e.g. MSc Artificial Intelligence"
                    className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-3 pl-9 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Degree Level
                </label>
                <select
                  value={form.degreeLevel}
                  onChange={(e) => setForm({ ...form, degreeLevel: e.target.value })}
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {DEGREE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Workflow & Counselor */}
          <div>
            <div className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-indigo-500" />
              Intake, Counselor & Status
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Session *
                </label>
                <input
                  type="text"
                  list="reactSessionOptions"
                  required
                  value={form.intake}
                  onChange={(e) => setForm({ ...form, intake: e.target.value })}
                  placeholder="e.g. Fall 2026 or 2026-2027"
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <datalist id="reactSessionOptions">
                  {INTAKES.map((i) => (
                    <option key={i} value={i} />
                  ))}
                  <option value="2026-2027" />
                  <option value="2027-2028" />
                </datalist>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Assigned Counselor
                </label>
                <select
                  value={form.counselor}
                  onChange={(e) => setForm({ ...form, counselor: e.target.value })}
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {COUNSELORS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Initial Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="h-9.5 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {APPLICATION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Initial Counselor Note (Optional)
            </label>
            <textarea
              rows={2}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="e.g. Verified original transcripts and IELTS score 7.0..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-600/25 transition-all hover:bg-indigo-500"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Save & Track Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
