'use client';

import React, { useState } from 'react';
import {
  PlusCircle,
  Users,
  Lock,
  Unlock,
  Trash2,
  MapPin,
  Phone,
  Wrench,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { useJobs } from '@/lib/store';
import { TRADE_CATEGORIES } from '@/lib/mockData';
import {
  ApplicationStatus,
  EmploymentType,
  PayPeriod,
  TradeCategory,
} from '@/types';

const PAY_PERIODS: PayPeriod[] = ['per day', 'per hour', 'per month', 'per project'];
const EMPLOYMENT_TYPES: EmploymentType[] = [
  'Full-Time',
  'Contract / Project',
  'Daily Rate',
  'Part-Time',
];

const APPLICANT_ACTIONS: { status: ApplicationStatus; label: string; style: string }[] = [
  {
    status: 'shortlisted',
    label: 'Shortlist',
    style: 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100',
  },
  {
    status: 'interview',
    label: 'Interview',
    style: 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100',
  },
  {
    status: 'hired',
    label: 'Hire',
    style: 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100',
  },
  {
    status: 'declined',
    label: 'Decline',
    style: 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100',
  },
];

export function EmployerPortal() {
  const {
    jobs,
    applications,
    addJob,
    toggleJobStatus,
    deleteJob,
    updateApplicationStatus,
  } = useJobs();

  const [showPostForm, setShowPostForm] = useState(true);
  const [expandedJobId, setExpandedJobId] = useState<string | null>(
    jobs[0]?.id ?? null
  );

  // Post Job Form state
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [trade, setTrade] = useState<TradeCategory>(TRADE_CATEGORIES[0]);
  const [location, setLocation] = useState('');
  const [payMin, setPayMin] = useState('750');
  const [payMax, setPayMax] = useState('1000');
  const [payPeriod, setPayPeriod] = useState<PayPeriod>('per day');
  const [employmentType, setEmploymentType] = useState<EmploymentType>('Full-Time');
  const [experienceRequired, setExperienceRequired] = useState('2+ years');
  const [certificationsText, setCertificationsText] = useState('');
  const [toolsRequired, setToolsRequired] = useState('Basic hand tools provided');
  const [description, setDescription] = useState('');
  const [urgent, setUrgent] = useState(false);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !company.trim() || !location.trim() || !description.trim()) {
      return;
    }

    const parsedMin = Math.max(0, Number(payMin) || 0);
    const parsedMax = Math.max(parsedMin, Number(payMax) || parsedMin);
    const certs = certificationsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    addJob({
      title: title.trim(),
      company: company.trim(),
      trade,
      location: location.trim(),
      payMin: parsedMin,
      payMax: parsedMax,
      payPeriod,
      employmentType,
      experienceRequired: experienceRequired.trim() || '1+ year',
      certifications: certs,
      toolsRequired: toolsRequired.trim() || 'Provided on site',
      description: description.trim(),
      urgent,
    });

    setTitle('');
    setCompany('');
    setLocation('');
    setCertificationsText('');
    setDescription('');
    setUrgent(false);
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Employer Portal</h1>
            <p className="mt-1 text-sm text-slate-500">
              Post skilled trade openings, manage active listings, and review worker applications.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPostForm((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{showPostForm ? 'Hide Post Job Form' : 'Post a New Job'}</span>
          </button>
        </div>
      </div>

      {/* Post a Job Form */}
      {showPostForm && (
        <form
          onSubmit={handleCreateJob}
          className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">Post a Skilled Trade Job</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Job Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Licensed Master Electrician"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Company / Contractor *
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Metro Build Corp"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Trade Category
              </label>
              <select
                value={trade}
                onChange={(e) => setTrade(e.target.value as TradeCategory)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                {TRADE_CATEGORIES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Site Location *
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Taguig, Metro Manila"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Min Pay (PHP)
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={payMin}
                  onChange={(e) => setPayMin(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Max Pay (PHP)
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={payMax}
                  onChange={(e) => setPayMax(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Pay Period
                </label>
                <select
                  value={payPeriod}
                  onChange={(e) => setPayPeriod(e.target.value as PayPeriod)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                >
                  {PAY_PERIODS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Work Type
                </label>
                <select
                  value={employmentType}
                  onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                >
                  {EMPLOYMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Experience Required
              </label>
              <input
                type="text"
                value={experienceRequired}
                onChange={(e) => setExperienceRequired(e.target.value)}
                placeholder="e.g. 2+ years"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Tools &amp; Gear Requirement
              </label>
              <input
                type="text"
                value={toolsRequired}
                onChange={(e) => setToolsRequired(e.target.value)}
                placeholder="e.g. Bring basic hand tools"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Certifications (comma-separated)
              </label>
              <input
                type="text"
                value={certificationsText}
                onChange={(e) => setCertificationsText(e.target.value)}
                placeholder="e.g. TESDA NC II, Safety Officer"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Job Scope &amp; Requirements *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the daily work, shift schedule, site safety rules, and allowances..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={urgent}
                onChange={(e) => setUrgent(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-slate-900"
              />
              <Flame className="h-4 w-4 text-amber-500" />
              <span>Mark as Urgent Hiring</span>
            </label>

            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Publish Job Posting
            </button>
          </div>
        </form>
      )}

      {/* Posted Jobs & Applicants */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Posted Jobs &amp; Applicants ({jobs.length})
        </h2>

        {jobs.map((job) => {
          const jobApps = applications.filter((a) => a.jobId === job.id);
          const isExpanded = expandedJobId === job.id;

          return (
            <div
              key={job.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        job.status === 'open'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {job.status === 'open' ? 'Open' : 'Closed'}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                      {job.trade}
                    </span>
                    {job.urgent && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        Urgent
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{job.title}</h3>
                  <p className="text-sm text-slate-600">
                    {job.company} · {job.location} · PHP {job.payMin.toLocaleString()}–
                    {job.payMax.toLocaleString()} {job.payPeriod}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedJobId(isExpanded ? null : job.id)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>
                      {isExpanded ? 'Hide' : 'View'} Applicants ({jobApps.length})
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleJobStatus(job.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    {job.status === 'open' ? (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        <span>Close</span>
                      </>
                    ) : (
                      <>
                        <Unlock className="h-3.5 w-3.5" />
                        <span>Reopen</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteJob(job.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 border-t border-slate-100 pt-4">
                  {jobApps.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      No applicants for this job yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {jobApps.map((app) => (
                        <div
                          key={app.id}
                          className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-slate-900">
                                  {app.workerName}
                                </span>
                                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700 border border-slate-200">
                                  {app.status}
                                </span>
                              </div>
                              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                                <span className="inline-flex items-center gap-1">
                                  <Phone className="h-3 w-3" />
                                  {app.phone}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {app.location}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Wrench className="h-3 w-3" />
                                  {app.yearsExperience} yrs exp ·{' '}
                                  {app.hasOwnTools ? 'Own tools' : 'No tools'}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs text-slate-600">
                                <strong>Certs:</strong> {app.certifications} ·{' '}
                                <strong>Availability:</strong> {app.availability}
                              </p>
                              {app.coverNote && (
                                <p className="mt-1 text-xs text-slate-700">
                                  &ldquo;{app.coverNote}&rdquo;
                                </p>
                              )}
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {APPLICANT_ACTIONS.map((action) => {
                                const isCurrent = app.status === action.status;
                                return (
                                  <button
                                    key={action.status}
                                    type="button"
                                    disabled={isCurrent}
                                    onClick={() =>
                                      updateApplicationStatus(app.id, action.status)
                                    }
                                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default ${action.style}`}
                                  >
                                    {isCurrent && <CheckCircle2 className="h-3 w-3" />}
                                    <span>{action.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
