import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KpiCards from './components/KpiCards';
import AnalyticsCharts from './components/AnalyticsCharts';
import UniversityPerformance from './components/UniversityPerformance';
import StudentTable from './components/StudentTable';
import AddStudentModal from './components/AddStudentModal';
import StudentDetailDrawer from './components/StudentDetailDrawer';
import {
  INITIAL_STUDENTS,
  INITIAL_NOTIFICATIONS,
  OFFER_STAGES,
  APPROVED_OR_ENROLLED_STAGES,
  PARTNER_UNIVERSITIES,
} from './data/mockData';
import { CheckCircle2 } from 'lucide-react';

const DOC_CYCLE = ['Verified', 'Pending', 'Missing'];

export default function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('overview');

  const [filters, setFilters] = useState({
    search: '',
    intake: 'All',
    university: 'All',
    country: 'All',
    status: 'All',
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  // Global filtered view (applies search + intake + country + university + status)
  // Note: KPIs and charts respond dynamically to search & intake & country & university!
  const cohortStudents = useMemo(() => {
    return students.filter((s) => {
      if (filters.intake !== 'All' && s.intake !== filters.intake) return false;
      if (filters.country !== 'All' && s.country !== filters.country) return false;
      if (filters.university !== 'All' && s.university !== filters.university) return false;
      if (filters.search.trim() !== '') {
        const q = filters.search.toLowerCase();
        const matches =
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.university.toLowerCase().includes(q) ||
          s.country.toLowerCase().includes(q) ||
          s.course.toLowerCase().includes(q) ||
          s.counselor.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [students, filters.intake, filters.country, filters.university, filters.search]);

  // Table filtered view (adds status filter on top of cohortStudents)
  const tableStudents = useMemo(() => {
    if (filters.status === 'All') return cohortStudents;
    return cohortStudents.filter((s) => s.status === filters.status);
  }, [cohortStudents, filters.status]);

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId) || null,
    [students, selectedStudentId]
  );

  const handleUpdateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      intake: 'All',
      university: 'All',
      country: 'All',
      status: 'All',
    });
  };

  const handleQuickFilterStatus = (statusValue) => {
    setFilters((prev) => ({
      ...prev,
      status: prev.status === statusValue ? 'All' : statusValue,
    }));
    const el = document.getElementById('section-students');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `New Application — ${newStudent.name}`,
        desc: `${newStudent.university} (${newStudent.course})`,
        time: 'Just now',
        unread: true,
        type: 'info',
      },
      ...prev,
    ]);
    showToast(`Added ${newStudent.name} to ${newStudent.university}`);
  };

  const handleStatusChange = (studentId, newStatus) => {
    const today = new Date().toISOString().slice(0, 10);
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId || s.status === newStatus) return s;
        const uniMatch = PARTNER_UNIVERSITIES.find((u) => u.name === s.university);
        const updatedCommission =
          newStatus === 'Rejected'
            ? 0
            : s.commission || (uniMatch ? uniMatch.commissionPerStudent : 2800);

        return {
          ...s,
          status: newStatus,
          offerType: OFFER_STAGES.has(newStatus)
            ? s.offerType || 'Unconditional'
            : s.offerType,
          commission: updatedCommission,
          lastUpdated: today,
          documents: {
            ...s.documents,
            'Offer Letter': OFFER_STAGES.has(newStatus)
              ? 'Verified'
              : s.documents['Offer Letter'],
            Visa: APPROVED_OR_ENROLLED_STAGES.has(newStatus)
              ? 'Verified'
              : newStatus === 'Visa Applied'
              ? 'Pending'
              : s.documents.Visa,
          },
          timeline: [
            ...(s.timeline || []),
            {
              date: today,
              title: `Status updated to ${newStatus}`,
              detail: `Stage transitioned from ${s.status} to ${newStatus}.`,
              status: newStatus,
            },
          ],
        };
      })
    );
    showToast(`Updated application status to "${newStatus}"`);
  };

  const handleToggleDocument = (studentId, docName) => {
    const today = new Date().toISOString().slice(0, 10);
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const current = s.documents[docName] || 'Missing';
        const next = DOC_CYCLE[(DOC_CYCLE.indexOf(current) + 1) % DOC_CYCLE.length];
        return {
          ...s,
          lastUpdated: today,
          documents: {
            ...s.documents,
            [docName]: next,
          },
        };
      })
    );
  };

  const handleAddNote = (studentId, text) => {
    const today = new Date().toISOString().slice(0, 10);
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          lastUpdated: today,
          notes: [
            ...(s.notes || []),
            {
              id: `note-${Date.now()}`,
              author: 'Roshni Bhattarai',
              date: today,
              text,
            },
          ],
        };
      })
    );
    showToast('Counselor note added');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const enrolledCount = cohortStudents.filter((s) =>
    APPROVED_OR_ENROLLED_STAGES.has(s.status)
  ).length;

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#0B1120] dark:text-slate-100">
      {/* Left Collapsible Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        totalStudents={cohortStudents.length}
        enrolledCount={enrolledCount}
      />

      {/* Right Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          searchQuery={filters.search}
          onSearchChange={(val) => handleUpdateFilter('search', val)}
          selectedIntake={filters.intake}
          onIntakeChange={(val) => handleUpdateFilter('intake', val)}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {/* Page Intro Banner */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                  Student Placement & Progress
                </h1>
                {filters.intake !== 'All' && (
                  <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                    {filters.intake}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                Real-time visibility into offer conversion, visa grants, university commissions, and student milestones.
              </p>
            </div>

            {(filters.country !== 'All' ||
              filters.university !== 'All' ||
              filters.status !== 'All') && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400">Active View:</span>
                {filters.country !== 'All' && (
                  <button
                    onClick={() => handleUpdateFilter('country', 'All')}
                    className="rounded-full bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300"
                  >
                    Country: {filters.country} ×
                  </button>
                )}
                {filters.university !== 'All' && (
                  <button
                    onClick={() => handleUpdateFilter('university', 'All')}
                    className="rounded-full bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300"
                  >
                    University: {filters.university} ×
                  </button>
                )}
                {filters.status !== 'All' && (
                  <button
                    onClick={() => handleUpdateFilter('status', 'All')}
                    className="rounded-full bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300"
                  >
                    Status: {filters.status} ×
                  </button>
                )}
              </div>
            )}
          </div>

          {/* A. Top KPI Summary Cards */}
          <KpiCards
            students={cohortStudents}
            onQuickFilterStatus={handleQuickFilterStatus}
          />

          {/* B. Visual Analytics & Charts */}
          <AnalyticsCharts
            students={cohortStudents}
            darkMode={darkMode}
            onFilterCountry={(country) =>
              handleUpdateFilter(
                'country',
                filters.country === country ? 'All' : country
              )
            }
            onFilterUniversity={(uni) =>
              handleUpdateFilter(
                'university',
                filters.university === uni ? 'All' : uni
              )
            }
          />

          {/* C. University Performance Breakdown */}
          <UniversityPerformance
            students={cohortStudents}
            selectedUniversity={filters.university}
            onSelectUniversity={(uni) => handleUpdateFilter('university', uni)}
          />

          {/* D. Detailed Student Tracking Table */}
          <StudentTable
            students={tableStudents}
            filters={filters}
            onUpdateFilters={handleUpdateFilter}
            onResetFilters={handleResetFilters}
            onSelectStudent={(student) => setSelectedStudentId(student.id)}
            onStatusChange={handleStatusChange}
          />
        </main>
      </div>

      {/* E1. Add New Student Modal */}
      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddStudent={handleAddStudent}
      />

      {/* E2. Student Detail Slide-Over Drawer */}
      <StudentDetailDrawer
        student={selectedStudent}
        onClose={() => setSelectedStudentId(null)}
        onStatusChange={handleStatusChange}
        onToggleDocument={handleToggleDocument}
        onAddNote={handleAddNote}
      />

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-xl dark:bg-slate-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
