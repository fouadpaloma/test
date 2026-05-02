'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const ADMIN_USERNAME = 'upay-admin';
const ADMIN_PASSWORD = 'SecureUPay123';
const AUTH_KEY = 'upay-admin-auth';

export default function AdminPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.localStorage.getItem(AUTH_KEY) === 'true') {
      router.replace('/applications');
    }
  }, [router]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      window.localStorage.setItem(AUTH_KEY, 'true');
      router.push('/applications');
      return;
    }

    setError('Invalid username or password.');
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-4 py-20">
        <div className="w-full rounded-[2rem] border border-slate-800 bg-slate-900/95 p-10 shadow-glass">
          <div className="mb-10 space-y-4">
            <p className="text-xs uppercase tracking-[0.32em] text-brand-400">Admin login</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white">Application results access</h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-400">
              Enter your admin username and password to view submitted applications. This page is the secure browser entry point for your application dashboard.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <label className="block text-sm text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.32em] text-slate-500">Username</span>
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="upay-admin"
                autoComplete="username"
              />
            </label>

            <label className="block text-sm text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.32em] text-slate-500">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-sm text-white outline-none transition focus:border-brand-500"
                placeholder="********"
                autoComplete="current-password"
              />
            </label>

            {error ? <p className="text-sm text-rose-300">{error}</p> : null}

            <div className="flex gap-3">
              <a
                href="/admin/vacancies"
                className="inline-flex rounded-2xl bg-brand-400 px-6 py-4 text-sm font-semibold text-brand-950 transition hover:bg-brand-300"
              >
                Manage vacancies
              </a>
              <button
                type="submit"
                className="inline-flex rounded-2xl bg-slate-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-600"
              >
                Sign in
              </button>
            </div>
          </form>

          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950/70 p-5 text-sm text-slate-400">
            <p className="font-semibold text-slate-100">Access info</p>
            <p className="mt-2">Open this in your browser at <span className="font-medium text-brand-200">/admin</span>.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
