'use client';

import React, { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Wrench,
  Clock,
  ShieldCheck,
  Flame,
  Briefcase,
  X,
  CheckCircle2,
  Banknote,
} from 'lucide-react';
import { useJobs } from '@/lib/store';
import { TRADE_CATEGORIES } from '@/lib/mockData';
import { EmploymentType, JobPosting, TradeCategory } from '@/types';

const EMPLOYMENT_TYPES: EmploymentType[] = [
  'Full-Time',
  'Contract / Project',
  'Daily Rate',
  'Part-Time',
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function JobBoard() {
  const { jobs, applications, submitApplication } = useJobs();

  const [search, setSearch] = useState('');
  const [selectedTrade, setSelectedTrade] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [urgentOnly, setUrgentOnly] = useState(false);

  const [applyingJob, setApplyingJob] = useState<JobPosting | null>(null);
  const [workerName, setWorkerName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [primaryTrade, setPrimaryTrade] = useState<TradeCategory>(TRADE_CATEGORIES[0]);
  const [yearsExperience, setYearsExperience] = useState('3');
  const [certifications, setCertifications] = useState('');
  const [hasOwnTools, setHasOwnTools] = useState(true);
  const [availability, setAvailability] = useState('Available immediately');
  const [coverNote, setCoverNote] = useState('');

  const openJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (job.status !== 'open') return false;
      if (urgentOnly && !job.urgent) return false;
      if (selectedTrade !== 'All' && job.trade !== selectedTrade) return false;
      if (selectedType !== 'All' && job.employmentType !== selectedType) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const matches =
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.location.toLowerCase().includes(q) ||
          job.trade.toLowerCase().includes(q) ||
          job.description.toLowerCase().includes(q) ||
          job.certifications.some((c) => c.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });
  }, [jobs, search, selectedTrade, selectedType, urgentOnly]);

  const appliedJobIds = useMemo(() => {
    return new Set(applications.map((a) => a.jobId));
  }, [applications]);

  const openApplyModal = (job: JobPosting) => {
    setApplyingJob(job);
    setPrimaryTrade(job.trade);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingJob) return;
    if (!workerName.trim() || !phone.trim() || !location.trim()) return;

    submitApplication({
      jobId: applyingJob.id,
      workerName: workerName.trim(),
      phone: phone.trim(),
      location: location.trim(),
      primaryTrade,
      yearsExperience: Math.max(0, Number(yearsExperience) || 0),
      certifications: certifications.trim() || 'None specified',
      hasOwnTools,
      availability: availability.trim() || 'Available immediately',
      coverNote: coverNote.trim() || 'Ready for site assessment and immediate deployment.',
    });

    setApplyingJob(null);
    setWorkerName('');
    setPhone('');
    setLocation('');
    setYearsExperience('3');
    setCertifications('');
    setHasOwnTools(true);
    setAvailability('Available immediately');
    setCoverNote('');
  };

  return (
    <section className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-300">
              <Wrench className="h-3.5 w-3.5" />
              Direct Skilled Trades Hiring
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Find Verified Blue-Collar &amp; Skilled Trade Jobs
            </h1>
            <p className="text-sm text-slate-300">
              Browse open roles across construction, electrical, welding, plumbing, automotive, and logistics. Apply directly with your trade experience and certifications.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-left sm:min-w-[240px]">
            <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
              <div className="text-xs text-slate-400">Open Roles</div>
              <div className="mt-1 text-2xl font-bold text-amber-400">
                {jobs.filter((j) => j.status === 'open').length}
              </div>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
              <div className="text-xs text-slate-400">Urgent Hiring</div>
              <div className="mt-1 text-2xl font-bold text-emerald-400">
                {jobs.filter((j) => j.status === 'open' && j.urgent).length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search trade, job title, company, or city..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedTrade}
              onChange={(e) => setSelectedTrade(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:bg-white focus:outline-none"
            >
              <option value="All">All Trades</option>
              {TRADE_CATEGORIES.map((trade) => (
                <option key={trade} value={trade}>
                  {trade}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:bg-white focus:outline-none"
            >
              <option value="All">All Types</option>
              {EMPLOYMENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center md:col-span-2">
            <button
              type="button"
              onClick={() => setUrgentOnly((v) => !v)}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                urgentOnly
                  ? 'border-amber-500 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Flame className="h-4 w-4 text-amber-500" />
              <span>Urgent Only</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          Showing <strong className="text-slate-900">{openJobs.length}</strong> open{' '}
          {openJobs.length === 1 ? 'position' : 'positions'}
        </span>
        {(search || selectedTrade !== 'All' || selectedType !== 'All' || urgentOnly) && (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedTrade('All');
              setSelectedType('All');
              setUrgentOnly(false);
            }}
            className="text-xs font-semibold text-slate-700 underline hover:text-slate-900 cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Job Cards */}
      {openJobs.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <Briefcase className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="mt-3 text-base font-semibold text-slate-900">
            No matching jobs found
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your filters or searching for another trade or city.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {openJobs.map((job) => {
            const hasApplied = appliedJobIds.has(job.id);
            return (
              <article
                key={job.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                          {job.trade}
                        </span>
                        {job.urgent && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                            <Flame className="h-3 w-3" />
                            Urgent
                          </span>
                        )}
                      </div>
                      <h2 className="mt-2 text-lg font-bold text-slate-900">{job.title}</h2>
                      <p className="text-sm font-medium text-slate-600">{job.company}</p>
                    </div>

                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700">
                        <Banknote className="h-4 w-4" />
                        <span>
                          {formatCurrency(job.payMin)} – {formatCurrency(job.payMax)}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">{job.payPeriod}</div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600">{job.description}</p>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {job.employmentType} · {job.experienceRequired}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Wrench className="h-3.5 w-3.5 text-slate-400" />
                      {job.toolsRequired}
                    </span>
                  </div>

                  {job.certifications.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                      {job.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-400">
                    Posted {new Date(job.postedAt).toLocaleDateString()}
                  </span>

                  {hasApplied ? (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Applied
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openApplyModal(job)}
                      className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
                    >
                      Apply Now
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Apply Modal */}
      {applyingJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  {applyingJob.trade}
                </span>
                <h2 id="apply-modal-title" className="mt-2 text-lg font-bold text-slate-900">
                  Apply for {applyingJob.title}
                </h2>
                <p className="text-sm text-slate-500">
                  {applyingJob.company} · {applyingJob.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingJob(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={workerName}
                    onChange={(e) => setWorkerName(e.target.value)}
                    placeholder="e.g. Roberto Santos"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Mobile / Contact Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0917-555-0192"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Current City / Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Quezon City"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Years of Experience *
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    required
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Primary Trade
                  </label>
                  <select
                    value={primaryTrade}
                    onChange={(e) => setPrimaryTrade(e.target.value as TradeCategory)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  >
                    {TRADE_CATEGORIES.map((trade) => (
                      <option key={trade} value={trade}>
                        {trade}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Availability
                  </label>
                  <input
                    type="text"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    placeholder="Available immediately"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Trade Certifications / Licenses (TESDA, Driver&apos;s License, etc.)
                </label>
                <input
                  type="text"
                  value={certifications}
                  onChange={(e) => setCertifications(e.target.value)}
                  placeholder="e.g. TESDA SMAW NC II, BOSH Safety"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasOwnTools}
                  onChange={(e) => setHasOwnTools(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900"
                />
                <span>I have my own basic hand tools / PPE</span>
              </label>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Short Work Summary / Note to Employer
                </label>
                <textarea
                  rows={3}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Mention recent projects, equipment operated, or shift availability..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setApplyingJob(null)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
