'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Job } from '../types/job';

interface ApplyModalProps {
  job: Job | null;
  open: boolean;
  onClose: () => void;
}

export function ApplyModal({ job, open, onClose }: ApplyModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [message, setMessage] = useState('');
  const [resumeName, setResumeName] = useState('');
  const [resumeData, setResumeData] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setCountry('');
    setLinkedin('');
    setMessage('');
    setResumeName('');
    setResumeData(undefined);
    setStatus('idle');
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!open || !job) return null;

  useEffect(() => {
    if (status !== 'success') return;
    if (!open) return;

    const timer = window.setTimeout(() => {
      handleClose();
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [status, open]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setResumeName('');
      setResumeData(undefined);
      return;
    }

    setResumeName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setResumeData(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!firstName || !lastName || !email || !phone || !country || !linkedin || !resumeName) {
      setError('Please complete all required fields and attach your CV.');
      return;
    }

    setStatus('sending');
    setError(null);

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobSlug: job.slug,
          jobTitle: job.title,
          firstName,
          lastName,
          email,
          phone,
          country,
          linkedin,
          resumeName,
          resumeData,
          message,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data?.error || 'Unable to submit application');
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError((err as Error).message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-brand-950/80 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[calc(100vh-4rem)] overflow-hidden rounded-[2rem] border border-brand-800 bg-brand-900 p-8 shadow-glass">
        <div className="max-h-[calc(100vh-5.5rem)] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-brand-400">Apply for role</p>
            <h3 className="mt-3 text-2xl font-semibold text-brand-100">{job.title}</h3>
            <p className="mt-3 text-sm leading-7 text-brand-200">Complete the application details below and attach your CV for faster review.</p>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close application modal"
            className="rounded-full border border-slate-700 px-3 py-2 text-slate-400 transition hover:border-slate-500 hover:text-white"
          >
            ×
          </button>
        </div>

        <form className="mt-8 space-y-6 pb-8" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-brand-200">
              <span>First name</span>
              <input
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="Jane"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-brand-200">
              <span>Last name</span>
              <input
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="Doe"
                required
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-brand-200">
              <span>Email address</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="jane@company.com"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-brand-200">
              <span>Phone number</span>
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="+1 555 123 4567"
                required
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-brand-200">
              <span>Country</span>
              <input
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="United Kingdom"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-brand-200">
              <span>LinkedIn profile</span>
              <input
                type="url"
                value={linkedin}
                onChange={(event) => setLinkedin(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="https://www.linkedin.com/in/janedoe"
                required
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-brand-200">
            <span>Attach CV</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
              required
            />
            {resumeName ? <p className="text-xs text-slate-400">Selected file: {resumeName}</p> : null}
          </label>

          <label className="space-y-2 text-sm text-brand-200">
            <span>Optional message</span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="min-h-[120px] w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
              placeholder="Tell us why you want this role..."
            />
          </label>

          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          {status === 'success' ? (
            <div className="rounded-3xl border border-emerald-500 bg-emerald-950/60 p-4 text-sm text-emerald-200">
              Application submitted successfully. You can close this window or submit another application.
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-brand-400 px-6 py-4 text-sm font-semibold text-brand-950 transition hover:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? 'Submitting…' : 'Submit application'}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-700 bg-transparent px-6 py-4 text-sm text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              Close
            </button>
          </div>
          <p className="text-xs text-slate-500">After successful submission, this modal will close automatically and return you to the vacancies list.</p>
        </form>
        </div>
      </div>
    </div>
  );
}
