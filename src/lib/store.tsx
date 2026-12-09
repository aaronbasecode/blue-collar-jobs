'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivePortal,
  ApplicationStatus,
  JobApplication,
  JobPosting,
} from '@/types';
import { INITIAL_APPLICATIONS, INITIAL_JOBS } from './mockData';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'error';
}

interface JobsContextType {
  activePortal: ActivePortal;
  setActivePortal: (portal: ActivePortal) => void;
  jobs: JobPosting[];
  applications: JobApplication[];
  addJob: (input: Omit<JobPosting, 'id' | 'status' | 'postedAt'>) => void;
  toggleJobStatus: (jobId: string) => void;
  deleteJob: (jobId: string) => void;
  submitApplication: (
    input: Omit<JobApplication, 'id' | 'status' | 'appliedAt'>
  ) => void;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  withdrawApplication: (appId: string) => void;
  resetDemoData: () => void;
  toast: ToastMessage | null;
  clearToast: () => void;
}

const STORAGE_KEY = 'blue_collar_jobs_v1';

const JobsContext = createContext<JobsContextType | undefined>(undefined);

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function JobsProvider({ children }: { children: React.ReactNode }) {
  const [activePortal, setActivePortal] = useState<ActivePortal>('jobs');
  const [jobs, setJobs] = useState<JobPosting[]>(INITIAL_JOBS);
  const [applications, setApplications] =
    useState<JobApplication[]>(INITIAL_APPLICATIONS);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (
    text: string,
    type: 'success' | 'info' | 'error' = 'info'
  ) => {
    setToast({ id: String(Date.now()), text, type });
  };

  const clearToast = () => setToast(null);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.jobs) && parsed.jobs.length) {
            setJobs(parsed.jobs);
          }
          if (Array.isArray(parsed.applications)) {
            setApplications(parsed.applications);
          }
          if (
            parsed.activePortal === 'jobs' ||
            parsed.activePortal === 'my_applications' ||
            parsed.activePortal === 'employer'
          ) {
            setActivePortal(parsed.activePortal);
          }
        }
      } catch {
        // ignore invalid storage
      }
      setHydrated(true);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ jobs, applications, activePortal })
      );
    } catch {
      // ignore quota errors
    }
  }, [jobs, applications, activePortal, hydrated]);

  const addJob: JobsContextType['addJob'] = (input) => {
    const newJob: JobPosting = {
      ...input,
      id: `job-${Date.now()}`,
      status: 'open',
      postedAt: todayStr(),
    };
    setJobs((prev) => [newJob, ...prev]);
    showToast(`Published "${newJob.title}" to the job board`, 'success');
  };

  const toggleJobStatus = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, status: j.status === 'open' ? 'closed' : 'open' }
          : j
      )
    );
    showToast('Job status updated', 'info');
  };

  const deleteJob = (jobId: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== jobId));
    setApplications((prev) => prev.filter((a) => a.jobId !== jobId));
    showToast('Job posting removed', 'info');
  };

  const submitApplication: JobsContextType['submitApplication'] = (input) => {
    const app: JobApplication = {
      ...input,
      id: `app-${Date.now()}`,
      status: 'pending',
      appliedAt: todayStr(),
    };
    setApplications((prev) => [app, ...prev]);
    showToast(
      `Application submitted! Employers can now review your profile.`,
      'success'
    );
  };

  const updateApplicationStatus = (
    appId: string,
    status: ApplicationStatus
  ) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status } : a))
    );
    showToast(`Applicant marked as ${status}`, 'success');
  };

  const withdrawApplication = (appId: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== appId));
    showToast('Application withdrawn', 'info');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setJobs(INITIAL_JOBS);
    setApplications(INITIAL_APPLICATIONS);
    showToast('Demo jobs and applications restored', 'info');
  };

  return (
    <JobsContext.Provider
      value={{
        activePortal,
        setActivePortal,
        jobs,
        applications,
        addJob,
        toggleJobStatus,
        deleteJob,
        submitApplication,
        updateApplicationStatus,
        withdrawApplication,
        resetDemoData,
        toast,
        clearToast,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
}

export function useJobs() {
  const ctx = useContext(JobsContext);
  if (!ctx) throw new Error('useJobs must be used inside JobsProvider');
  return ctx;
}
