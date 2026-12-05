import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Image, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { complaintApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { DemoBadge, StatusBadge } from '../components/StatusBadge';

export default function Complaints() {
  const { isAdmin } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [editing, setEditing] = useState(null);
  const [photoView, setPhotoView] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await complaintApi.list();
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

  const counts = useMemo(() => ({
    total: rows.length,
    pending: rows.filter((r) => r.status === 'Pending').length,
    inProgress: rows.filter((r) => r.status === 'In Progress').length,
    resolved: rows.filter((r) => r.status === 'Resolved').length,
  }), [rows]);

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();
    return rows.filter((r) => {
      const matchSearch =
        !term ||
        r.location.toLowerCase().includes(term) ||
        r.category.toLowerCase().includes(term) ||
        r.description.toLowerCase().includes(term) ||
        r.reporterName.toLowerCase().includes(term);
      const matchStatus = !statusFilter || r.status === statusFilter;
      const matchPriority = !priorityFilter || r.priority === priorityFilter;
      return matchSearch && matchStatus && matchPriority;
    });
  }, [rows, search, statusFilter, priorityFilter]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError('');
    try {
      const updated = await complaintApi.update(editing.id, {
        status: editing.status,
        priority: editing.priority,
        resolutionRemarks: editing.resolutionRemarks,
      });
      setRows((prev) => prev.map((r) => (r.id === editing.id ? updated : r)));
      setEditing(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await complaintApi.remove(id);
      setRows((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Maintenance Tracking
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Reported Street-Light Problems
          </h1>
        </div>
        <Link
          to="/report"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={16} /> Log New Issue
        </Link>
      </div>

      {/* Pending & Resolved Tracker Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['Total Reports', counts.total, 'border-l-[#0f1b38]'],
          ['Pending Review', counts.pending, 'border-l-amber-500'],
          ['In Progress', counts.inProgress, 'border-l-sky-500'],
          ['Resolved', counts.resolved, 'border-l-emerald-600'],
        ].map(([label, val, border]) => (
          <div key={label} className={`rounded-2xl border border-slate-200 border-l-4 ${border} bg-white p-4 shadow-xs`}>
            <p className="text-xs font-semibold text-slate-500">{label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0f1b38]">{val}</p>
          </div>
        ))}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Search & Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs md:grid-cols-12">
        <label className="relative md:col-span-6">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by location, category, or description…"
            className="h-10 w-full rounded-xl border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
          />
        </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-emerald-500 md:col-span-3"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-emerald-500 md:col-span-3"
        >
          <option value="">All Priorities</option>
          <option value="Urgent">Urgent</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Loading maintenance reports…
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <AlertTriangle size={30} className="mx-auto text-slate-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#0f1b38]">No problem reports found</h2>
          <p className="mt-1 text-sm text-slate-500">
            Community maintenance submissions will appear here for review and resolution.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Location &amp; Reporter</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Photo</th>
                  <th className="px-4 py-3">Remarks</th>
                  {isAdmin && <th className="px-4 py-3 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#0f1b38]">{row.location}</span>
                        {row.isDemo && <DemoBadge />}
                      </div>
                      <p className="text-xs text-slate-500">
                        By: {row.reporterName || 'Anonymous'} · {row.description.slice(0, 60)}
                        {row.description.length > 60 ? '…' : ''}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">{row.category}</td>
                    <td className="px-4 py-3.5 text-slate-600">{row.reportDate}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge value={row.priority} />
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge value={row.status} />
                    </td>
                    <td className="px-4 py-3.5">
                      {row.photoUrl ? (
                        <button
                          type="button"
                          onClick={() => setPhotoView(row.photoUrl)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0f1b38] hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          <Image size={13} /> View
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">None</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {row.resolutionRemarks || '—'}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3.5">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setEditing({ ...row })}
                            aria-label="Update complaint"
                            className="grid size-9 place-items-center rounded-lg text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(row.id)}
                            aria-label="Delete complaint"
                            className="grid size-9 place-items-center rounded-lg text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Admin Update Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="absolute inset-0 bg-[#091124]/60 backdrop-blur-xs"
            aria-label="Close modal"
          />
          <form onSubmit={handleUpdate} className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Admin Triage &amp; Resolution
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-[#0f1b38]">{editing.location}</h2>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                <strong className="text-[#0f1b38]">{editing.category}:</strong> {editing.description}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm font-medium text-slate-700">
                  Complaint Status
                  <select
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Maintenance Priority
                  <select
                    value={editing.priority}
                    onChange={(e) => setEditing({ ...editing, priority: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                Resolution Remarks
                <textarea
                  rows={3}
                  value={editing.resolutionRemarks}
                  onChange={(e) => setEditing({ ...editing, resolutionRemarks: e.target.value })}
                  placeholder="Enter technician assignment, parts replaced, or closure remarks…"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {saving ? 'Updating…' : 'Save Update'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Photo Lightbox Modal */}
      {photoView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setPhotoView('')}
            className="absolute inset-0 bg-[#091124]/80"
            aria-label="Close photo"
          />
          <div className="relative max-w-2xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl">
            <button
              type="button"
              onClick={() => setPhotoView('')}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-[#091124]/80 text-white"
            >
              <X size={18} />
            </button>
            <img src={photoView} alt="Reported street-light issue" className="max-h-[80vh] rounded-xl object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
