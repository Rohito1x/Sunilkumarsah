import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  Menu,
  Calendar,
  X,
  CheckCheck,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { INTAKES } from '../data/mockData';

export default function Header({
  searchQuery,
  onSearchChange,
  selectedIntake,
  onIntakeChange,
  darkMode,
  onToggleDarkMode,
  onOpenMobileMenu,
  onOpenAddModal,
  notifications,
  onMarkAllRead,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-[#0F172A]/85">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Global Search */}
        <div className="flex flex-1 items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search student, ID, university, course, counselor..."
              className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 pr-9 pl-10 text-sm text-slate-800 placeholder-slate-400 transition-all outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Intake Semester Filter */}
          <div className="relative hidden sm:flex items-center">
            <Calendar className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
            <select
              value={selectedIntake}
              onChange={(e) => onIntakeChange(e.target.value)}
              aria-label="Filter by intake semester"
              className="h-9.5 appearance-none rounded-xl border border-slate-200 bg-white pr-8 pl-8.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors outline-none hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600"
            >
              <option value="All">All Intakes (2026–27)</option>
              {INTAKES.map((intake) => (
                <option key={intake} value={intake}>
                  {intake}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-400" />
          </div>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-amber-400"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle color theme"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-[#0F172A]">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Activity Alerts
                  </span>
                  {unreadCount > 0 && (
                    <button
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-64 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-xl px-3 py-2.5 transition-colors ${
                        n.unread
                          ? 'bg-indigo-50/60 dark:bg-indigo-500/10'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {n.title}
                        </span>
                        <span className="shrink-0 text-[10px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {n.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Primary Add Student CTA */}
          <button
            onClick={onOpenAddModal}
            className="inline-flex h-9.5 items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-indigo-600/25 transition-all hover:bg-indigo-500 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Student</span>
          </button>

          {/* User Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1 pr-2.5 pl-1.5 shadow-2xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-xs font-bold text-white">
                RB
              </div>
              <div className="hidden text-left md:block">
                <div className="text-xs font-semibold leading-tight text-slate-800 dark:text-slate-100">
                  Roshni B.
                </div>
                <div className="text-[10px] leading-tight text-slate-400">Director</div>
              </div>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Roshni Bhattarai
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Chief Counseling Officer
                  </div>
                </div>
                <div className="pt-1.5">
                  <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    <span>TITI & QEAC Certified</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Intake Filter Strip */}
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-2 sm:hidden dark:border-slate-800/80">
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Intake Cohort:
        </span>
        <select
          value={selectedIntake}
          onChange={(e) => onIntakeChange(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <option value="All">All Intakes (2026–27)</option>
          {INTAKES.map((intake) => (
            <option key={intake} value={intake}>
              {intake}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
