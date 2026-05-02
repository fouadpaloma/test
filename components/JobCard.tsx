import { Job } from '../types/job';

interface JobCardProps {
  job: Job;
  onSelect: (job: Job) => void;
}

export function JobCard({ job, onSelect }: JobCardProps) {
  return (
    <article
      onClick={() => onSelect(job)}
      className="group cursor-pointer rounded-3xl border border-brand-800 bg-brand-950 p-6 shadow-glass transition duration-300 hover:-translate-y-1 hover:border-brand-700 hover:bg-brand-900"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{job.department}</p>
          <h3 className="mt-3 text-xl font-semibold text-white">{job.title}</h3>
        </div>
        <span className="rounded-full border border-slate-700 px-3 py-1 text-xs uppercase text-slate-400">
          {job.type}
        </span>
      </div>
      <p className="mt-5 text-sm leading-7 text-slate-300">{job.description}</p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm text-brand-400">
        <span>{job.location}</span>
        <span className="h-1 w-1 rounded-full bg-brand-700" />
        <span>{job.type}</span>
      </div>
      <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-300 transition group-hover:text-brand-100">
        <span>View role</span>
        <span aria-hidden="true">→</span>
      </div>
    </article>
  );
}