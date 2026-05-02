import { Job } from '../types/job';
import { JobCard } from './JobCard';

interface JobListProps {
  jobs: Job[];
  onSelect: (job: Job) => void;
}

export function JobList({ jobs, onSelect }: JobListProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {jobs.map((job) => (
        <JobCard key={job.slug} job={job} onSelect={onSelect} />
      ))}
    </div>
  );
}