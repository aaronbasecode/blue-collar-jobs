'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { JobBoard } from '@/components/JobBoard';
import { MyApplications } from '@/components/MyApplications';
import { EmployerPortal } from '@/components/EmployerPortal';
import { Toast } from '@/components/Toast';
import { useJobs } from '@/lib/store';

export default function HomePage() {
  const { activePortal } = useJobs();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activePortal === 'jobs' && <JobBoard />}
        {activePortal === 'my_applications' && <MyApplications />}
        {activePortal === 'employer' && <EmployerPortal />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        BlueCollar Jobs · Direct Hiring Platform for Skilled Trades &amp; Employers
      </footer>

      <Toast />
    </div>
  );
}
