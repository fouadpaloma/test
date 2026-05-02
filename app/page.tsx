'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Job } from '../types/job';
import { brand, values } from '../data/branding';
import { SectionContainer } from '../components/SectionContainer';
import { FilterBar } from '../components/FilterBar';
import { JobList } from '../components/JobList';
import { JobDetailPanel } from '../components/JobDetailPanel';
import { ApplyModal } from '../components/ApplyModal';

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const selectedJobRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function loadJobs() {
      try {
        const response = await fetch('/api/vacancies');
        if (response.ok) {
          const data = (await response.json()) as Job[];
          setJobs(data);
        }
      } catch (error) {
        console.error('Failed to load vacancies:', error);
      } finally {
        setIsLoadingJobs(false);
      }
    }

    loadJobs();
  }, []);

  useEffect(() => {
    if (!selectedJob || typeof window === 'undefined') {
      return;
    }

    if (window.innerWidth < 1024 && selectedJobRef.current) {
      selectedJobRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedJob]);

  const departments = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.department))).sort(),
    [jobs],
  );
  const locations = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.location))).sort(),
    [jobs],
  );

  const filteredJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (selectedDepartment === 'All' || job.department === selectedDepartment) &&
          (selectedLocation === 'All' || job.location === selectedLocation),
      ),
    [selectedDepartment, selectedLocation, jobs],
  );

  if (isLoadingJobs) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
        <p className="text-slate-400">Loading vacancies…</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <SectionContainer variant="dark">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:items-center lg:gap-24">
          <div className="max-w-2xl space-y-8">
            <p className="inline-flex rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs uppercase tracking-[0.32em] text-slate-400">
              Careers at UPay
            </p>
            <div className="space-y-6">
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                {brand.heroTitle}
              </h1>
              <p className="max-w-xl text-lg leading-8 text-brand-200">
                {brand.heroCopy}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#roles"
                className="inline-flex items-center justify-center rounded-2xl bg-brand-400 px-6 py-4 text-sm font-semibold text-brand-950 transition hover:bg-brand-300"
              >
                {brand.heroPrimaryCta}
              </a>
              <a
                href="#culture"
                className="inline-flex items-center justify-center rounded-2xl border border-brand-700 bg-brand-950/90 px-6 py-4 text-sm text-brand-200 transition hover:border-brand-500 hover:text-brand-100"
              >
                {brand.heroSecondaryCta}
              </a>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-lg shadow-slate-950/30 transition hover:border-slate-700">
                <h2 className="text-xl font-semibold text-white">{value.title}</h2>
                <p className="mt-3 text-slate-300 leading-7">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="light">
        <div className="mx-auto max-w-7xl">
          <div id="culture" className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-start">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Why UPay</p>
              <h2 className="text-3xl font-semibold text-slate-950">{brand.missionTitle}</h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                {brand.missionCopy}
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm shadow-slate-200/20">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Mission</p>
                <p className="mt-4 text-slate-700 leading-7">
                  Enable every business and consumer to move money globally with clarity, security, and composability.
                </p>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm shadow-slate-200/20">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Team</p>
                <p className="mt-4 text-slate-700 leading-7">
                  We collaborate across design, engineering, product, and operations to solve payment problems with discipline and scale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="dark">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Open roles</p>
              <h2 id="roles" className="mt-4 text-4xl font-semibold tracking-tight text-white">
                Current opportunities.
              </h2>
            </div>
            <a
              href="/applications"
              className="inline-flex items-center justify-center rounded-2xl border border-brand-700 bg-brand-950/90 px-5 py-3 text-sm text-brand-200 transition hover:border-brand-500 hover:text-brand-100"
            >
              View submitted applications
            </a>
          </div>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
            <div className="space-y-8">
              <FilterBar
                departments={departments}
                locations={locations}
                activeDepartment={selectedDepartment}
                activeLocation={selectedLocation}
                onDepartmentChange={setSelectedDepartment}
                onLocationChange={setSelectedLocation}
              />
              {filteredJobs.length > 0 ? (
                <JobList jobs={filteredJobs} onSelect={setSelectedJob} />
              ) : (
                <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-slate-300">
                  No roles match the selected filters. Try a different department or location.
                </div>
              )}
            </div>
            <div>
              {selectedJob ? (
                <div ref={selectedJobRef}>
                  <JobDetailPanel
                    job={selectedJob}
                    onApply={() => setIsApplyOpen(true)}
                    onClose={() => setSelectedJob(null)}
                  />
                </div>
              ) : (
                <div className="rounded-[2rem] border border-brand-800 bg-brand-950/95 p-8 text-brand-200">
                  <div className="space-y-4">
                    <p className="text-sm uppercase tracking-[0.24em] text-brand-400">No role selected</p>
                    <p className="text-lg text-brand-100">Select a role from the list to review responsibilities, requirements, and apply.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="light">
        <div className="mx-auto max-w-7xl space-y-8 text-slate-700">
          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Still deciding?</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950">Join a team that values clarity, trust, and progress.</h2>
            </div>
            <p className="text-lg leading-8">
              At UPay, work is shaped by thoughtful design, disciplined execution, and a global mindset. We are looking for people who care deeply about building payment products with control and confidence.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-sm shadow-slate-200/20">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Value proposition</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-semibold text-slate-950">Global</p>
                <p className="mt-3 text-slate-600 leading-7">Build products that work across fiat and crypto rails worldwide.</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-950">Premium</p>
                <p className="mt-3 text-slate-600 leading-7">Deliver polished end-to-end experiences for enterprise and consumer audiences.</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-950">Stable</p>
                <p className="mt-3 text-slate-600 leading-7">Shape a platform built on reliability, security, and strong operational controls.</p>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      <ApplyModal job={selectedJob} open={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
    </main>
  );
}