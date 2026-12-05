const STYLES = {
  Working: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  'Existing Working': 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  Completed: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  Resolved: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  'Up to Date': 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  Good: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',

  Damaged: 'bg-rose-100 text-rose-800 ring-rose-600/20',
  'Non-Working': 'bg-rose-100 text-rose-800 ring-rose-600/20',
  Urgent: 'bg-rose-100 text-rose-800 ring-rose-600/20',
  Poor: 'bg-rose-100 text-rose-800 ring-rose-600/20',
  'Needs Replacement': 'bg-rose-100 text-rose-800 ring-rose-600/20',

  'Under Maintenance': 'bg-amber-100 text-amber-800 ring-amber-600/20',
  'Poorly Illuminated': 'bg-amber-100 text-amber-800 ring-amber-600/20',
  Pending: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  'In Progress': 'bg-sky-100 text-sky-800 ring-sky-600/20',
  High: 'bg-orange-100 text-orange-800 ring-orange-600/20',
  Fair: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  Scheduled: 'bg-sky-100 text-sky-800 ring-sky-600/20',

  Proposed: 'bg-indigo-100 text-indigo-800 ring-indigo-600/20',
  'Proposed Solar': 'bg-indigo-100 text-indigo-800 ring-indigo-600/20',
  Planned: 'bg-indigo-100 text-indigo-800 ring-indigo-600/20',
  Medium: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  Low: 'bg-slate-100 text-slate-600 ring-slate-500/20',

  Solar: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Conventional: 'bg-slate-100 text-slate-700 ring-slate-500/20',
};

export function StatusBadge({ value }) {
  if (!value) return <span className="text-slate-400">—</span>;
  const cls = STYLES[value] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${cls}`}>
      {value}
    </span>
  );
}

export function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-400/40">
      Demo
    </span>
  );
}
