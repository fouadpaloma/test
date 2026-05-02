import { Job } from '../types/job';

interface JobDetailPanelProps {
  job: Job;
  onApply: (job: Job) => void;
  onClose: () => void;
}

export function JobDetailPanel({ job, onApply, onClose }: JobDetailPanelProps) {
  return (
    <aside className="rounded-[2rem] border border-brand-800 bg-brand-950 p-8 shadow-glass">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.28em] text-brand-400">
            <span>{job.department}</span>
            <span className="h-1 w-1 rounded-full bg-brand-700" />
            <span>{job.location}</span>
          </div>
          <h2 className="mt-4 text-3xl font-semibold text-white">{job.title}</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">{job.description}</p>
        </div>
        <button
          onClick={onClose}
          className="rounded-full border border-brand-700 px-3 py-2 text-sm text-brand-200 transition hover:border-brand-500 hover:text-brand-100"
        >
          Close
        </button>
      </div>
      <button
        onClick={() => onApply(job)}
        className="w-full rounded-2xl bg-brand-400 px-5 py-4 text-sm font-semibold text-brand-950 transition hover:bg-brand-300"
      >
        Apply now
      </button>
      <div className="mt-10 space-y-10 text-sm leading-7 text-brand-200">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Role details</p>
          <div className="mt-6 space-y-6 rounded-[1.5rem] border border-slate-800 bg-slate-950/80 p-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Responsibilities</p>
              <ul className="mt-4 space-y-3 pl-5 text-slate-300">
                {job.responsibilities.map((item) => (
                  <li key={item} className="list-disc leading-7">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Requirements</p>
              <ul className="mt-4 space-y-3 pl-5 text-slate-300">
                {job.requirements.map((item) => (
                  <li key={item} className="list-disc leading-7">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Why UPay</p>
          <p className="mt-3 text-slate-300">Join a team that designs payments for global consumers, enterprise partners, and next-generation crypto rails.</p>
        </div>
      </div>
    </aside>
  );
}