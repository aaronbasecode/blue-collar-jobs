'use client';

import React from 'react';
import { HardHat, Briefcase, FileCheck2, Building2, RotateCcw } from 'lucide-react';
import { useJobs } from '@/lib/store';
import { ActivePortal } from '@/types';

export function Navbar() {
  const { activePortal, setActivePortal, jobs, applications, resetDemoData } = useJobs();
  const openJobsCount = jobs.filter((j) => j.status === 'open').length;

  const tabs: { id: ActivePortal; label: string; icon: React.ReactNode; count?: number }[] = [
    {
      id: 'jobs',
      label: 'Find Jobs',
      icon: <Briefcase className="w-4 h-4" />,
      count: openJobsCount,
    },
    {
      id: 'my_applications',
      label: 'My Applications',
      icon: <FileCheck2 className="w-4 h-4" />,
      count: applications.length,
    },
    {
      id: 'employer',
      label: 'Employer Portal',
      icon: <Building2 className="w-4 h-4" />,
      count: jobs.length,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
            <HardHat className="h-5 w-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-slate-900">
              BlueCollar Jobs
            </div>
            <div className="text-xs text-slate-500">
              Skilled Trades &amp; Direct Hiring Board
            </div>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-1.5" aria-label="Primary portals">
          {tabs.map((tab) => {
            const isActive = activePortal === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePortal(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isActive
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white text-slate-700'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={resetDemoData}
          title="Reset demo jobs and applications"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo</span>
        </button>
      </div>
    </header>
  );
}
