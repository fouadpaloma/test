import { ChangeEvent } from 'react';

interface FilterBarProps {
  departments: string[];
  locations: string[];
  activeDepartment: string;
  activeLocation: string;
  onDepartmentChange: (value: string) => void;
  onLocationChange: (value: string) => void;
}

export function FilterBar({
  departments,
  locations,
  activeDepartment,
  activeLocation,
  onDepartmentChange,
  onLocationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
      <div className="flex flex-wrap gap-3">
        <label className="flex items-center gap-2 text-sm text-brand-300">
          Department
          <select
            value={activeDepartment}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => onDepartmentChange(event.target.value)}
            className="rounded-xl border border-brand-800 bg-brand-950 px-3 py-2 text-sm text-brand-100 outline-none transition focus:border-brand-400"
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
            className="rounded-xl border border-brand-800 bg-brand-950 px-3 py-2 text-sm text-brand-100 outline-none transition focus:border-brand-400"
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
      <p className="text-sm text-brand-400">
        {activeDepartment === 'All' && activeLocation === 'All'
          ? 'All roles available globally'
          : 'Filtered roles match your filters'}
      </p>
    </div>
  );
}