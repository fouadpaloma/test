'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Application } from '../../types/application';
import { SectionContainer } from '../../components/SectionContainer';

const AUTH_KEY = 'upay-admin-auth';

export default function ApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const auth = window.localStorage.getItem(AUTH_KEY);
    if (auth !== 'true') {
      router.replace('/admin');
      return;
    }

    setAuthenticated(true);
  }, [router]);

  useEffect(() => {
    if (authenticated !== true) return;

    async function load() {
      try {
        const response = await fetch('/api/applications');
        if (!response.ok) {
          throw new Error('Unable to load submissions');
        }
        const data = (await response.json()) as Application[];
        setApplications(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [authenticated]);

  const handleLogout = () => {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(AUTH_KEY);
    router.push('/admin');
  };

  const handleExportCSV = () => {
    if (applications.length === 0) return;

    const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Phone', 'Country', 'LinkedIn', 'Resume File', 'Message', 'Job Title', 'Submitted At'];
    const rows = applications.map((app) => [
      app.id,
      app.firstName,
      app.lastName,
      app.email,
      app.phone,
      app.country,
      app.linkedin,
      app.resumeName,
      app.message || '',
      app.jobTitle,
      new Date(app.submittedAt).toLocaleString(),
    ]);

    const csvContent = [
      headers.map((h) => `"${h}"`).join(','),
      ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `upay-applications-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (authenticated === null) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-50">
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-slate-400">Checking admin access…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <SectionContainer variant="dark">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Application dashboard</p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Submitted applications</h1>
              <p className="max-w-2xl text-lg leading-8 text-brand-200">
                Review every candidate who submitted through the UPay careers form. Each entry includes contact details, LinkedIn profile, location, and the attached CV file name.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => router.push('/admin/vacancies')}
                className="inline-flex rounded-2xl border border-brand-700 bg-brand-950/90 px-5 py-3 text-sm text-brand-200 transition hover:border-brand-500 hover:text-brand-100"
              >
                Edit vacancies
              </button>
              <button
                type="button"
                onClick={handleExportCSV}
                disabled={applications.length === 0}
                className="inline-flex rounded-2xl bg-brand-400 px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                ↓ Export as CSV
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex rounded-2xl border border-brand-700 bg-brand-950/90 px-5 py-3 text-sm text-brand-200 transition hover:border-brand-500 hover:text-brand-100"
              >
                Logout
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-slate-300">Loading submissions…</div>
          ) : error ? (
            <div className="rounded-[2rem] border border-rose-700 bg-rose-950/70 p-8 text-rose-200">{error}</div>
          ) : applications.length === 0 ? (
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-slate-300">No applications have been submitted yet.</div>
          ) : (
            <div className="space-y-6">
              {applications.map((application) => (
                <div key={application.id} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-sm shadow-slate-950/20">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-brand-400">{application.jobTitle}</p>
                      <h2 className="mt-2 text-2xl font-semibold text-white">{application.firstName} {application.lastName}</h2>
                      <p className="text-sm text-slate-400">Submitted {new Date(application.submittedAt).toLocaleString()}</p>
                    </div>
                    <span className="inline-flex rounded-full border border-slate-700 px-3 py-2 text-xs uppercase tracking-[0.28em] text-brand-200">
                      {application.country}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Contact</p>
                      <p className="mt-2 text-sm text-slate-200">{application.email}</p>
                      <p className="text-sm text-slate-200">{application.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">LinkedIn</p>
                      <a href={application.linkedin} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-brand-200 underline decoration-brand-600 decoration-2 hover:text-brand-100">
                        {application.linkedin}
                      </a>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Resume</p>
                      <p className="mt-2 text-sm text-slate-200">{application.resumeName}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Message</p>
                      <p className="mt-2 text-sm text-slate-200">{application.message || 'No message provided.'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SectionContainer>
    </main>
  );
}
