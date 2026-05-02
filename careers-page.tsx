import { useMemo, useState, type ChangeEvent, type ReactNode } from 'react';

type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

const jobs: Job[] = [
  {
    slug: 'product-design-lead',
    title: 'Product Design Lead',
    department: 'Design',
    location: 'Remote / Global',
    type: 'Full-time',
    description:
      'Design elegant payments experiences across wallets, commerce and enterprise flows. Own product quality from concept to launch within a global fintech ecosystem.',
    responsibilities: [
      'Lead design systems and interface experiences for consumer and enterprise products.',
      'Translate complex payment journeys into simplified, polished interactions.',
      'Collaborate closely with product, engineering, and compliance to deliver trust-centered design.',
      'Mentor other designers and shape our product design culture.',
    ],
    requirements: [
      '7+ years of product design experience, ideally in fintech or payments.',
      'Proven experience launching cross-border or crypto-enabled products.',
      'Strong visual, interaction, and systems thinking skills.',
      'Comfort working in a fast-moving team with high design standards.',
    ],
  },
  {
    slug: 'backend-engineer-payments',
    title: 'Backend Engineer, Payments',
    department: 'Engineering',
    location: 'New York, NY',
    type: 'Full-time',
    description:
      'Build robust infrastructure for payment authorization, settlement, and crypto custody. Focus on reliability, security, and seamless cross-border scaling.',
    responsibilities: [
      'Develop APIs and event-driven services for payments and wallet infrastructure.',
      'Optimize transaction flows for low latency and high resiliency.',
      'Partner with security and compliance to maintain industry-grade controls.',
      'Drive code quality through peer review, testing, and observability.',
    ],
    requirements: [
      '5+ years of backend engineering experience with distributed systems.',
      'Experience in payments, banking, or crypto infrastructure is strongly preferred.',
      'Fluent in TypeScript, Go, Python, or similar server-side languages.',
      'Deep understanding of API design, databases, and service orchestration.',
    ],
  },
  {
    slug: 'growth-marketing-manager',
    title: 'Growth Marketing Manager',
    department: 'Marketing',
    location: 'London, UK',
    type: 'Full-time',
    description:
      'Develop sophisticated acquisition and retention strategies for UPay’s global products. Lead campaigns that reflect our premium position in digital payments.',
    responsibilities: [
      'Own performance channels and lifecycle campaigns for digital wallet activation.',
      'Build measurement frameworks for acquisition efficiency and healthy growth.',
      'Collaborate with product, design, and analytics to surface meaningful insights.',
      'Refine messaging for enterprise and consumer audiences across regions.',
    ],
    requirements: [
      '4+ years of growth or performance marketing experience, preferably in fintech.',
      'Strong analytical skills and experience with campaign measurement tools.',
      'Excellent writing, planning, and stakeholder communication skills.',
      'A bias for decision-making grounded in customer behavior and business outcomes.',
    ],
  },
  {
    slug: 'enterprise-partnerships',
    title: 'Enterprise Partnerships Lead',
    department: 'Sales',
    location: 'Singapore',
    type: 'Full-time',
    description:
      'Build strategic partnerships with banks, enterprise platforms, and fintech services to expand UPay’s global payments network.',
    responsibilities: [
      'Identify and nurture high-value partnerships across payments and crypto ecosystems.',
      'Own commercial negotiations, go-to-market strategy, and joint product delivery.',
      'Align internal teams around partner success and operational execution.',
      'Monitor market signals and shape offers that generate long-term revenue.',
    ],
    requirements: [
      '5+ years of B2B partnerships or business development experience.',
      'Experience in payments, fintech, or financial infrastructure partnerships.',
      'Excellent stakeholder management and deal execution skills.',
      'Comfort operating at the intersection of product, operations, and sales.',
    ],
  },
];

const values = [
  {
    title: 'Clear conviction',
    description: 'We build products that are easy to understand, fast to trust, and precise in execution.',
  },
  {
    title: 'Global perspective',
    description: 'We design for global rails, multiple currencies, and every customer context.',
  },
  {
    title: 'Control with confidence',
    description: 'We balance ambition with discipline across product, security, and operations.',
  },
];

const SectionContainer = ({
  children,
  variant = 'light',
}: {
  children: ReactNode;
  variant?: 'light' | 'dark';
}) => {
  const base = 'py-16 px-6 sm:px-8 lg:px-10';
  const theme = variant === 'dark' ? 'bg-slate-950 text-slate-50' : 'bg-white text-slate-950';
  return <section className={`${base} ${theme}`}>{children}</section>;
};

const FilterBar = ({
  departments,
  locations,
  activeDepartment,
  activeLocation,
  onDepartmentChange,
  onLocationChange,
}: {
  departments: string[];
  locations: string[];
  activeDepartment: string;
  activeLocation: string;
  onDepartmentChange: (value: string) => void;
  onLocationChange: (value: string) => void;
}) => (
  <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
    <div className="flex flex-wrap gap-3">
      <label className="flex items-center gap-2 text-sm text-slate-400">
        Department
        <select
          value={activeDepartment}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => onDepartmentChange(event.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-blue-400"
        >
          <option value="All">All</option>
          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-2 text-sm text-slate-400">
        Location
        <select
          value={activeLocation}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => onLocationChange(event.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-blue-400"
        >
          <option value="All">All</option>
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </label>
    </div>
    <p className="text-sm text-slate-400">
      {activeDepartment === 'All' && activeLocation === 'All'
        ? `${jobs.length} roles available globally`
        : `${jobs.filter((job) =>
            (activeDepartment === 'All' || job.department === activeDepartment) &&
            (activeLocation === 'All' || job.location === activeLocation),
          ).length} roles match your filters`}
    </p>
  </div>
);

const JobCard = ({ job, onSelect }: { job: Job; onSelect: (job: Job) => void }) => (
  <article
    onClick={() => onSelect(job)}
    className="group cursor-pointer rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-sm shadow-slate-950/10 transition duration-300 hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900"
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
    <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-400">
      <span>{job.location}</span>
      <span className="h-1 w-1 rounded-full bg-slate-600" />
      <span>{job.type}</span>
    </div>
    <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-300 transition group-hover:text-blue-200">
      <span>View role</span>
      <span aria-hidden="true">→</span>
    </div>
  </article>
);

const JobList = ({ jobs, onSelect }: { jobs: Job[]; onSelect: (job: Job) => void }) => (
  <div className="grid gap-6 sm:grid-cols-2">
    {jobs.map((job) => (
      <JobCard key={job.slug} job={job} onSelect={onSelect} />
    ))}
  </div>
);

const JobDetailPanel = ({
  job,
  onApply,
}: {
  job: Job;
  onApply: (job: Job) => void;
}) => (
  <aside className="sticky top-8 rounded-[2rem] border border-slate-800 bg-slate-950 p-8 shadow-lg shadow-slate-950/20">
    <div className="mb-8">
      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.28em] text-slate-500">
        <span>{job.department}</span>
        <span className="h-1 w-1 rounded-full bg-slate-600" />
        <span>{job.location}</span>
      </div>
      <h2 className="mt-4 text-3xl font-semibold text-white">{job.title}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-300">{job.description}</p>
    </div>
    <button
      onClick={() => onApply(job)}
      className="w-full rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
    >
      Apply now
    </button>
    <div className="mt-8 space-y-6 text-sm leading-7 text-slate-300">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Overview</p>
        <p className="mt-3 text-slate-300">{job.description}</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Why UPay</p>
        <p className="mt-3 text-slate-300">Join a team that designs payments for global consumers, enterprise partners, and next-generation crypto rails.</p>
      </div>
    </div>
  </aside>
);

const ApplyModal = ({
  job,
  open,
  onClose,
}: {
  job: Job | null;
  open: boolean;
  onClose: () => void;
}) => {
  if (!open || !job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Apply for role</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">{job.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">Submit your application and take the next step in shaping the future of payments.</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close application modal"
            className="rounded-full border border-slate-700 px-3 py-2 text-slate-400 transition hover:border-slate-500 hover:text-white"
          >
            ×
          </button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Department</p>
            <p className="mt-2 text-sm text-slate-100">{job.department}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Location</p>
            <p className="mt-2 text-sm text-slate-100">{job.location}</p>
          </div>
        </div>
        <div className="mt-8 space-y-4 text-sm text-slate-300">
          <p>
            Our application process is designed for clarity and speed. You’ll move through a concise interview framework with product, engineering, and leadership stakeholders.
          </p>
          <p>
            If you prefer, you can also reach us at{' '}
            <a href="mailto:careers@upay.com" className="text-blue-300 hover:text-blue-200">
              careers@upay.com
            </a>
            .
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={`https://jobs.upay.com/apply/${job.slug}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          >
            Open application form
          </a>
          <button
            onClick={onClose}
            className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-700 bg-transparent px-6 py-4 text-sm text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default function CareersPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedJob, setSelectedJob] = useState<Job | null>(jobs[0]);
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  const departments = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.department))).sort(),
    [],
  );
  const locations = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.location))).sort(),
    [],
  );

  const filteredJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (selectedDepartment === 'All' || job.department === selectedDepartment) &&
          (selectedLocation === 'All' || job.location === selectedLocation),
      ),
    [selectedDepartment, selectedLocation],
  );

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
                Build the future of payments.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-300">
                Join UPay to design and deliver premium digital and crypto payment experiences for global consumers and enterprise partners.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#roles"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                View open roles
              </a>
              <a
                href="#culture"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-6 py-4 text-sm text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Our culture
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
              <h2 className="text-3xl font-semibold text-slate-950">A fintech platform built for clarity and confidence.</h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                UPay brings wallets, payments, and enterprise infrastructure into a single ecosystem. We rear in precision, reliability, and thoughtful control at every layer.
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
                <div className="grid gap-8">
                  <JobDetailPanel job={selectedJob} onApply={() => setIsApplyOpen(true)} />
                  <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-slate-300">
                    <h3 className="text-xl font-semibold text-white">Role details</h3>
                    <div className="mt-6 space-y-6">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Responsibilities</p>
                        <ul className="mt-4 space-y-3 pl-5 text-slate-300">
                          {selectedJob.responsibilities.map((item) => (
                            <li key={item} className="list-disc leading-7">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Requirements</p>
                        <ul className="mt-4 space-y-3 pl-5 text-slate-300">
                          {selectedJob.requirements.map((item) => (
                            <li key={item} className="list-disc leading-7">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-slate-300">
                  Select a role to review responsibilities and requirements.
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
