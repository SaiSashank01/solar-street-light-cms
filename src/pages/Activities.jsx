import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDays, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { activityApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { DemoBadge, StatusBadge } from '../components/StatusBadge';

const EMPTY_FORM = {
  title: '',
  category: 'Survey',
  activityDate: new Date().toISOString().slice(0, 10),
  status: 'Planned',
  leadMember: '',
  description: '',
};

export default function Activities() {
  const { isAdmin } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await activityApi.list();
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
        r.title.toLowerCase().includes(term) ||
        r.leadMember.toLowerCase().includes(term) ||
        r.description.toLowerCase().includes(term);
      const matchStatus = !statusFilter || r.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [rows, search, statusFilter]);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({
      title: row.title,
      category: row.category,
      activityDate: row.activityDate,
      status: row.status,
      leadMember: row.leadMember || '',
      description: row.description || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing) {
        const updated = await activityApi.update(editing.id, form);
        setRows((prev) => prev.map((r) => (r.id === editing.id ? updated : r)));
      } else {
        const created = await activityApi.create(form);
        setRows((prev) => [created, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await activityApi.remove(id);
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
            Date-Wise Progress Tracking
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Project Activities ({filtered.length})
          </h1>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Plus size={16} /> Log Activity
          </button>
        )}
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
            placeholder="Search project activities or lead member…"
            className="h-10 w-full rounded-xl border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
          />
        </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
        >
          <option value="">All Statuses</option>
          <option value="Planned">Planned</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Loading project activities…
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <CalendarDays size={30} className="mx-auto text-slate-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#0f1b38]">No activities logged yet</h2>
          <p className="mt-1 text-sm text-slate-500">
            Track weekly CSP fieldwork, community surveys, audits, and outreach sessions here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((row) => (
            <article key={row.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-[#0f1b38]">
                      {row.activityDate}
                    </span>
                    <StatusBadge value={row.status} />
                    {row.isDemo && <DemoBadge />}
                  </div>
                  <h2 className="mt-2.5 font-display text-lg font-bold text-[#0f1b38]">{row.title}</h2>
                  <p className="text-xs font-medium text-emerald-700">
                    {row.category} {row.leadMember ? `· Lead: ${row.leadMember}` : ''}
                  </p>
                </div>
                {isAdmin && (
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(row)}
                      className="grid size-8 place-items-center rounded-lg text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(row.id)}
                      className="grid size-8 place-items-center rounded-lg text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )}
              </div>
              {row.description && <p className="mt-3 text-sm leading-6 text-slate-600">{row.description}</p>}
            </article>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-[#091124]/60 backdrop-blur-xs"
            aria-label="Close modal"
          />
          <form onSubmit={handleSave} className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <h2 className="font-display text-xl font-bold text-[#0f1b38]">
                {editing ? 'Update Activity' : 'Log Project Activity'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Activity Title *
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Ward 3 Night Lighting Audit"
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Category
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                >
                  {['Survey', 'Audit', 'Outreach', 'Installation', 'Review Meeting', 'Other'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700">
                Activity Date *
                <input
                  required
                  type="date"
                  value={form.activityDate}
                  onChange={(e) => setForm({ ...form, activityDate: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Status
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                >
                  <option value="Planned">Planned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700">
                Lead Member
                <input
                  value={form.leadMember}
                  onChange={(e) => setForm({ ...form, leadMember: e.target.value })}
                  placeholder="Team member name"
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Description
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {saving ? 'Saving…' : editing ? 'Save Changes' : 'Create Activity'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
