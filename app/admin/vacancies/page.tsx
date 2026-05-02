'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Job } from '../../../types/job';

const AUTH_KEY = 'upay-admin-auth';

export default function VacanciesAdminPage() {
  const router = useRouter();
  const [vacancies, setVacancies] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Job>>({
    slug: '',
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    description: '',
    responsibilities: [],
    requirements: [],
  });
  const [formError, setFormError] = useState<string | null>(null);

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
        const response = await fetch('/api/vacancies');
        if (!response.ok) throw new Error('Failed to load vacancies');
        const data = (await response.json()) as Job[];
        setVacancies(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [authenticated]);

  const handleEdit = (vacancy: Job) => {
    setEditingSlug(vacancy.slug);
    setFormData(vacancy);
    setShowForm(true);
    setFormError(null);
  };

  const handleNew = () => {
    setEditingSlug(null);
    setFormData({
      slug: '',
      title: '',
      department: '',
      location: '',
      type: 'Full-time',
      description: '',
      responsibilities: [],
      requirements: [],
    });
    setShowForm(true);
    setFormError(null);
  };

  const handleDelete = async (slug: string) => {
    if (!window.confirm(`Are you sure you want to delete "${slug}"?`)) return;

    try {
      const response = await fetch(`/api/vacancies?slug=${slug}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete vacancy');
      setVacancies(vacancies.filter((v) => v.slug !== slug));
    } catch (err) {
      setFormError((err as Error).message);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (!formData.slug || !formData.title || !formData.department || !formData.location || !formData.type || !formData.description) {
      setFormError('All fields are required');
      return;
    }

    try {
      const method = editingSlug ? 'PUT' : 'POST';
      const response = await fetch('/api/vacancies', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save vacancy');
      }

      const saved = await response.json();

      if (editingSlug) {
        setVacancies(vacancies.map((v) => (v.slug === editingSlug ? saved : v)));
      } else {
        setVacancies([...vacancies, saved]);
      }

      setShowForm(false);
    } catch (err) {
      setFormError((err as Error).message);
    }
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
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Vacancies management</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Manage job openings</h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleNew}
              className="inline-flex rounded-2xl bg-brand-400 px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-300"
            >
              + Add vacancy
            </button>
            <button
              type="button"
              onClick={() => {
                window.localStorage.removeItem(AUTH_KEY);
                router.push('/admin');
              }}
              className="inline-flex rounded-2xl border border-brand-700 bg-brand-950/90 px-5 py-3 text-sm text-brand-200 transition hover:border-brand-500 hover:text-brand-100"
            >
              Logout
            </button>
          </div>
        </div>

        {showForm ? (
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">{editingSlug ? 'Edit vacancy' : 'New vacancy'}</h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-slate-400 transition hover:text-white"
              >
                ✕
              </button>
            </div>

            {formError && <p className="mb-4 text-sm text-rose-300">{formError}</p>}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-300">
                  <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Slug (URL-friendly)</span>
                  <input
                    value={formData.slug || ''}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                    placeholder="backend-engineer-payments"
                    disabled={!!editingSlug}
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Job title</span>
                  <input
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                    placeholder="Backend Engineer, Payments"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="space-y-2 text-sm text-slate-300">
                  <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Department</span>
                  <input
                    value={formData.department || ''}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                    placeholder="Engineering"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Location</span>
                  <input
                    value={formData.location || ''}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                    placeholder="New York, NY"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Type</span>
                  <select
                    value={formData.type || 'Full-time'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                  </select>
                </label>
              </div>

              <label className="space-y-2 text-sm text-slate-300">
                <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Description</span>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-[120px] w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                  placeholder="Brief description of the role..."
                />
              </label>

              <label className="space-y-2 text-sm text-slate-300">
                <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Responsibilities (one per line)</span>
                <textarea
                  value={(formData.responsibilities || []).join('\n')}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value.split('\n').filter(Boolean) })}
                  className="min-h-[120px] w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                  placeholder="Lead design systems&#10;Mentor designers&#10;etc..."
                />
              </label>

              <label className="space-y-2 text-sm text-slate-300">
                <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">Requirements (one per line)</span>
                <textarea
                  value={(formData.requirements || []).join('\n')}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value.split('\n').filter(Boolean) })}
                  className="min-h-[120px] w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-500"
                  placeholder="7+ years experience&#10;Proficient in TypeScript&#10;etc..."
                />
              </label>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="inline-flex rounded-2xl bg-brand-400 px-6 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-300"
                >
                  {editingSlug ? 'Update vacancy' : 'Create vacancy'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="inline-flex rounded-2xl border border-slate-700 bg-transparent px-6 py-3 text-sm text-slate-300 transition hover:border-slate-500 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : null}

        {isLoading ? (
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-slate-300">Loading vacancies…</div>
        ) : error ? (
          <div className="rounded-[2rem] border border-rose-700 bg-rose-950/70 p-8 text-rose-200">{error}</div>
        ) : vacancies.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-slate-300">No vacancies. Create one to get started.</div>
        ) : (
          <div className="space-y-4">
            {vacancies.map((vacancy) => (
              <div key={vacancy.slug} className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-900 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">{vacancy.title}</h3>
                  <p className="text-sm text-slate-400">
                    {vacancy.department} • {vacancy.location} • {vacancy.type}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(vacancy)}
                    className="inline-flex rounded-2xl border border-brand-700 bg-brand-950/90 px-4 py-2 text-sm text-brand-200 transition hover:border-brand-500 hover:text-brand-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(vacancy.slug)}
                    className="inline-flex rounded-2xl border border-rose-700 bg-rose-950/90 px-4 py-2 text-sm text-rose-200 transition hover:border-rose-500 hover:text-rose-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
