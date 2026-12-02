import React from 'react';
import {
  LayoutDashboard,
  Users,
  Building2,
  BarChart3,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, sectionId: 'section-overview' },
  { id: 'analytics', label: 'Placement Funnel', icon: BarChart3, sectionId: 'section-analytics' },
  { id: 'universities', label: 'Partner Universities', icon: Building2, sectionId: 'section-universities' },
  { id: 'students', label: 'Student Tracking', icon: Users, sectionId: 'section-students' },
];

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  activeNav,
  onSelectNav,
  totalStudents,
  enrolledCount,
}) {
  const handleNavClick = (item) => {
    onSelectNav(item.id);
    const el = document.getElementById(item.sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onCloseMobile();
  };

  const sidebarContent = (isMobile = false) => {
    const isCompact = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col justify-between bg-[#0F172A] text-slate-300 select-none">
        <div>
          {/* Brand Header */}
          <div
            className={`flex h-16 items-center border-b border-slate-800/80 px-4 ${
              isCompact ? 'justify-center' : 'justify-between'
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/25">
                <GraduationCap className="h-5 w-5" />
              </div>
              {!isCompact && (
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold tracking-tight text-white">
                    VisionPath
                  </div>
                  <div className="truncate text-[11px] font-medium text-slate-400">
                    Placement OS
                  </div>
                </div>
              )}
            </div>

            {isMobile ? (
              <button
                onClick={onCloseMobile}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            ) : (
              !isCompact && (
                <button
                  onClick={onToggleCollapse}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                  title="Collapse sidebar"
                  aria-label="Collapse sidebar"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )
            )}
          </div>

          {!isMobile && isCompact && (
            <div className="flex justify-center pt-3">
              <button
                onClick={onToggleCollapse}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                title="Expand sidebar"
                aria-label="Expand sidebar"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Navigation Menu */}
          <div className="px-3 py-5">
            {!isCompact && (
              <div className="mb-2.5 px-3 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                Workspace
              </div>
            )}
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item)}
                    title={isCompact ? item.label : undefined}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                      isCompact ? 'justify-center' : ''
                    } ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                    }`}
                  >
                    <Icon
                      className={`h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-105 ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'
                      }`}
                    />
                    {!isCompact && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Summary Widget */}
        <div className="border-t border-slate-800/80 p-3">
          {!isCompact ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  Intake Yield
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                  Live
                </span>
              </div>
              <div className="mt-2.5 flex items-baseline justify-between">
                <div>
                  <div className="text-lg font-bold text-white tabular-nums">
                    {enrolledCount} / {totalStudents}
                  </div>
                  <div className="text-[11px] text-slate-400">Approved / Enrolled</div>
                </div>
                <CheckCircle2 className="h-5 w-5 text-emerald-400/80" />
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                  style={{
                    width: `${totalStudents ? Math.round((enrolledCount / totalStudents) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 py-1 text-center">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span className="text-[10px] font-bold text-white tabular-nums">
                {enrolledCount}/{totalStudents}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-slate-800/80 transition-all duration-300 lg:block ${
          collapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{sidebarContent(false)}</div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-64 shadow-2xl">{sidebarContent(true)}</aside>
        </div>
      )}
    </>
  );
}
