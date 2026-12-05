import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Eye, Plus, Search, Trash2, X } from 'lucide-react';
import { surveyApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { DemoBadge, StatusBadge } from '../components/StatusBadge';

export default function Surveys() {
  const { isAdmin } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterSatisfied, setFilterSatisfied] = useState('');
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await surveyApi.list();
      setRows(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();
    return rows.filter((r) => {
      const matchSearch =
        !term ||
        r.villageArea.toLowerCase().includes(term) ||
        r.residentName.toLowerCase().includes(term) ||
        r.suggestions.toLowerCase().includes(term);
      const matchSat = !filterSatisfied || r.satisfied === filterSatisfied;
      return matchSearch && matchSat;
    });
  }, [rows, search, filterSatisfied]);

  const handleDelete = async (id) => {
    try {
      await surveyApi.remove(id);
      setRows((prev) => prev.filter((r) => r.id !== id));
      if (selected?.id === id) setSelected(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">Community Data</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Survey Responses ({filtered.length})
          </h1>
        </div>
        <Link
          to="/survey"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={16} /> New Survey Response
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:flex-row">
        <label className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by village/area, resident name, or suggestion…"
            className="h-10 w-full rounded-xl border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
          />
        </label>
        <select
          value={filterSatisfied}
          onChange={(e) => setFilterSatisfied(e.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
        >
          <option value="">All satisfaction levels</option>
          <option value="Yes">Satisfied: Yes</option>
          <option value="No">Satisfied: No</option>
          <option value="Unsure">Satisfied: Unsure</option>
        </select>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Loading survey responses…
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <ClipboardList size={30} className="mx-auto text-slate-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#0f1b38]">No survey responses yet</h2>
          <p className="mt-1 text-sm text-slate-500">
            Submitted community surveys from Bhogapuram residents will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Respondent</th>
                  <th className="px-4 py-3">Area</th>
                  <th className="px-4 py-3">Satisfied</th>
                  <th className="px-4 py-3">Night Safety</th>
                  <th className="px-4 py-3">Solar Aware</th>
                  <th className="px-4 py-3">Solar Support</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5 font-medium text-[#0f1b38]">
                      <div className="flex items-center gap-2">
                        <span>{row.isAnonymous || !row.residentName ? 'Anonymous' : row.residentName}</span>
                        {row.isDemo && <DemoBadge />}
                      </div>
                      <span className="text-xs text-slate-500">{row.ageGroup}</span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">{row.villageArea}</td>
                    <td className="px-4 py-3.5">{row.satisfied}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge value={row.nightSafety} />
                    </td>
                    <td className="px-4 py-3.5">{row.solarAware}</td>
                    <td className="px-4 py-3.5">{row.solarSupport}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setSelected(row)}
                          aria-label="View survey details"
                          className="grid size-9 place-items-center rounded-lg text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          <Eye size={16} />
                        </button>
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => handleDelete(row.id)}
                            aria-label="Delete survey"
                            className="grid size-9 place-items-center rounded-lg text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-[#091124]/60 backdrop-blur-xs"
            aria-label="Close modal"
          />
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-lg font-bold text-[#0f1b38]">
                    {selected.isAnonymous || !selected.residentName
                      ? 'Anonymous Resident'
                      : selected.residentName}
                  </h2>
                  {selected.isDemo && <DemoBadge />}
                </div>
                <p className="text-xs text-slate-500">
                  {selected.villageArea} · Submitted {new Date(selected.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {[
                ['Age Group', selected.ageGroup],
                ['Gender', selected.gender || 'Not specified'],
                ['Satisfied with lighting', selected.satisfied],
                ['All lights working', selected.allWorking],
                ['Insufficient night light', selected.insufficientLighting],
                ['Power interruptions', selected.powerInterruptions],
                ['Night-time safety', selected.nightSafety],
                ['Solar awareness', selected.solarAware],
                ['Solar support', selected.solarSupport],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-slate-50 p-3">
                  <dt className="text-xs text-slate-500">{k}</dt>
                  <dd className="mt-0.5 font-semibold text-[#0f1b38]">{v}</dd>
                </div>
              ))}
            </dl>
            {selected.suggestions && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-xs font-semibold text-slate-500">Additional Suggestions</p>
                <p className="mt-1 text-sm text-[#0f1b38]">{selected.suggestions}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
