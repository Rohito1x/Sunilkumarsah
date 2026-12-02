import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  ArrowUpDown,
  Eye,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Filter,
} from 'lucide-react';
import {
  APPLICATION_STATUSES,
  STATUS_CONFIG,
  COUNTRIES,
  INTAKES,
  PARTNER_UNIVERSITIES,
} from '../data/mockData';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
}

const AVATAR_GRADIENTS = [
  'from-indigo-500 to-blue-600',
  'from-emerald-500 to-teal-600',
  'from-violet-500 to-purple-600',
  'from-amber-500 to-orange-600',
  'from-sky-500 to-cyan-600',
  'from-rose-500 to-pink-600',
];

export default function StudentTable({
  students,
  filters,
  onUpdateFilters,
  onResetFilters,
  onSelectStudent,
  onStatusChange,
}) {
  const [sortField, setSortField] = useState('lastUpdated');
  const [sortDir, setSortDir] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 7;

  const universityOptions = useMemo(() => {
    const set = new Set(PARTNER_UNIVERSITIES.map((u) => u.name));
    students.forEach((s) => set.add(s.university));
    return Array.from(set).sort();
  }, [students]);

  const sortedStudents = useMemo(() => {
    const copy = [...students];
    copy.sort((a, b) => {
      let valA = a[sortField] || '';
      let valB = b[sortField] || '';
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return copy;
  }, [students, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedStudents = sortedStudents.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setCurrentPage(1);
  };

  const handleFilterChange = (key, value) => {
    onUpdateFilters(key, value);
    setCurrentPage(1);
  };

  const handleExportCsv = () => {
    const headers = [
      'Student ID',
      'Full Name',
      'Email',
      'Phone',
      'Passport No',
      'Target University',
      'Country',
      'Program',
      'Degree Level',
      'Intake',
      'Counselor',
      'Status',
      'Commission USD',
      'Last Updated',
    ];

    const escapeCsv = (val) => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const rows = sortedStudents.map((s) =>
      [
        s.id,
        s.name,
        s.email,
        s.phone,
        s.passportNo,
        s.university,
        s.country,
        s.course,
        s.degreeLevel,
        s.intake,
        s.counselor,
        s.status,
        s.commission,
        s.lastUpdated,
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `student-placements-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const hasActiveFilters =
    filters.university !== 'All' ||
    filters.country !== 'All' ||
    filters.intake !== 'All' ||
    filters.status !== 'All' ||
    filters.search !== '';

  return (
    <section
      id="section-students"
      className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white shadow-2xs dark:border-slate-800 dark:bg-[#0F172A]"
    >
      {/* Header & Toolbar */}
      <div className="border-b border-slate-100 p-5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Detailed Student Tracking
              </h2>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 tabular-nums dark:bg-indigo-500/15 dark:text-indigo-300">
                {sortedStudents.length} records
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Click any student row to inspect documents, timeline & counselor notes
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  onResetFilters();
                  setCurrentPage(1);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-500/10"
            >
              <Download className="h-3.5 w-3.5" />
              Export to CSV
            </button>
          </div>
        </div>

        {/* Multi-Filter Controls */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Filter by name, ID, program..."
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/80 pr-3 pl-8.5 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="lg:col-span-2">
            <select
              value={filters.university}
              onChange={(e) => handleFilterChange('university', e.target.value)}
              aria-label="Filter by university"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="All">All Universities</option>
              {universityOptions.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={filters.country}
              onChange={(e) => handleFilterChange('country', e.target.value)}
              aria-label="Filter by country"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="All">All Countries</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={filters.intake}
              onChange={(e) => handleFilterChange('intake', e.target.value)}
              aria-label="Filter by intake"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="All">All Intakes</option>
              {INTAKES.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              aria-label="Filter by status"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="All">All Statuses</option>
              {APPLICATION_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
              <th className="px-5 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('name')}
                  className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Student
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('university')}
                  className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  University & Country
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">Course / Degree</th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('intake')}
                  className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Intake
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">Counselor</th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('status')}
                  className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Status
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('lastUpdated')}
                  className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Updated
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-xs dark:divide-slate-800/80">
            {paginatedStudents.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-5 py-12 text-center">
                  <div className="mx-auto flex max-w-xs flex-col items-center">
                    <Filter className="mb-2 h-8 w-8 text-slate-300 dark:text-slate-700" />
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      No matching student records
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try clearing your active filters or adding a new student application.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedStudents.map((student, idx) => {
                const statusInfo = STATUS_CONFIG[student.status] || STATUS_CONFIG.Applied;
                const grad = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length];
                return (
                  <tr
                    key={student.id}
                    onClick={() => onSelectStudent(student)}
                    className="group cursor-pointer transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${grad} text-xs font-bold text-white shadow-2xs`}
                        >
                          {getInitials(student.name)}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                            {student.name}
                          </div>
                          <div className="font-mono text-[11px] text-slate-400">
                            {student.id}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {student.university}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {student.country}
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="max-w-[210px] truncate font-medium text-slate-700 dark:text-slate-300">
                        {student.course}
                      </div>
                      <span className="mt-0.5 inline-block rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {student.degreeLevel}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-medium text-slate-700 dark:text-slate-300">
                        {student.intakeMonth}
                      </div>
                      <div className="text-[11px] text-slate-400">{student.intake}</div>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap font-medium text-slate-700 dark:text-slate-300">
                      {student.counselor}
                    </td>

                    <td
                      className="px-4 py-3.5 whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center">
                        <select
                          value={student.status}
                          onChange={(e) => onStatusChange(student.id, e.target.value)}
                          aria-label={`Change status for ${student.name}`}
                          className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold outline-none transition-all ${statusInfo.badgeClass}`}
                        >
                          {APPLICATION_STATUSES.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-500 tabular-nums dark:text-slate-400">
                      {student.lastUpdated}
                    </td>

                    <td
                      className="px-5 py-3.5 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectStudent(student)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/15"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5 text-xs dark:border-slate-800">
        <div className="text-slate-500 dark:text-slate-400">
          Showing{' '}
          <span className="font-semibold text-slate-800 tabular-nums dark:text-slate-200">
            {sortedStudents.length === 0 ? 0 : (safePage - 1) * pageSize + 1}
          </span>
          –
          <span className="font-semibold text-slate-800 tabular-nums dark:text-slate-200">
            {Math.min(safePage * pageSize, sortedStudents.length)}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-slate-800 tabular-nums dark:text-slate-200">
            {sortedStudents.length}
          </span>{' '}
          students
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => setCurrentPage(pageNum)}
              className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-semibold tabular-nums transition-colors ${
                pageNum === safePage
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
