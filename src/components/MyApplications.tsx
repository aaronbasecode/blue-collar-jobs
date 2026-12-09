'use client';

import React from 'react';
import {
  FileCheck2,
  MapPin,
  Phone,
  Wrench,
  Clock,
  Trash2,
  Briefcase,
} from 'lucide-react';
import { useJobs } from '@/lib/store';
import { ApplicationStatus } from '@/types';

const STATUS_STYLES: Record<
  ApplicationStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: 'Pending Review',
    badgeClass: 'bg-slate-100 text-slate-700',
  },
  shortlisted: {
    label: 'Shortlisted',
    badgeClass: 'bg-sky-100 text-sky-800',
  },
  interview: {
    label: 'For Interview',
    badgeClass: 'bg-amber-100 text-amber-800',
  },
  hired: {
    label: 'Hired',
    badgeClass: 'bg-emerald-100 text-emerald-800',
  },
  declined: {
    label: 'Declined',
    badgeClass: 'bg-rose-100 text-rose-700',
  },
};

export function MyApplications() {
  const { applications, jobs, withdrawApplication, setActivePortal } = useJobs();

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">My Applications</h1>
            <p className="mt-1 text-sm text-slate-500">
              Track the status of your skilled trade applications and employer updates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActivePortal('jobs')}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            <Briefcase className="h-4 w-4" />
            <span>Browse Open Jobs</span>
          </button>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <FileCheck2 className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="mt-3 text-base font-semibold text-slate-900">
            No applications submitted yet
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Head over to Find Jobs to apply for an open skilled trade position.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const job = jobs.find((j) => j.id === app.jobId);
            const statusInfo = STATUS_STYLES[app.status];

            return (
              <article
                key={app.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusInfo.badgeClass}`}
                      >
                        {statusInfo.label}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                        {app.primaryTrade}
                      </span>
                    </div>
                    <h2 className="pt-1 text-lg font-bold text-slate-900">
                      {job ? job.title : 'Position Unavailable'}
                    </h2>
                    <p className="text-sm font-medium text-slate-600">
                      {job ? `${job.company} · ${job.location}` : 'Job listing removed'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => withdrawApplication(app.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Withdraw</span>
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3.5 text-xs text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <span className="block font-semibold text-slate-800">Applicant</span>
                    <span>{app.workerName}</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Phone className="mt-0.5 h-3.5 w-3.5 text-slate-400" />
                    <div>
                      <span className="block font-semibold text-slate-800">Contact</span>
                      <span>{app.phone}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 text-slate-400" />
                    <div>
                      <span className="block font-semibold text-slate-800">Location</span>
                      <span>{app.location}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Wrench className="mt-0.5 h-3.5 w-3.5 text-slate-400" />
                    <div>
                      <span className="block font-semibold text-slate-800">Experience</span>
                      <span>
                        {app.yearsExperience} yrs · {app.hasOwnTools ? 'Has own tools' : 'Needs tools'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    <strong className="text-slate-700">Certifications:</strong>{' '}
                    {app.certifications}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    Applied {new Date(app.appliedAt).toLocaleDateString()}
                  </span>
                </div>

                {app.coverNote && (
                  <p className="mt-2 text-sm text-slate-600">
                    <span className="font-semibold text-slate-800">Note:</span> {app.coverNote}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
