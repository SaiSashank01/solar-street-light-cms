import { useCallback, useEffect, useMemo, useState } from 'react';
import { LampDesk, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { lightApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { DemoBadge, StatusBadge } from '../components/StatusBadge';

const EMPTY_FORM = {
  lightCode: '',
  location: '',
  villageName: 'Bhogapuram',
  lightType: 'Solar',
  workingStatus: 'Working',
  installationDate: '',
  batteryStatus: 'Good',
  maintenanceStatus: 'Up to Date',
  description: '',
};

export default function StreetLights() {
  const { isAdmin } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await lightApi.list();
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
        r.location.toLowerCase().includes(term) ||
        r.lightCode.toLowerCase().includes(term) ||
        r.villageName.toLowerCase().includes(term) ||
        r.description.toLowerCase().includes(term);

      const matchStatus =
        !statusFilter ||
        (statusFilter === 'NON_WORKING'
          ? r.workingStatus !== 'Working'
          : r.workingStatus === statusFilter);

      const matchType = !typeFilter || r.lightType === typeFilter;
      return matchSearch && matchStatus && matchType;
    });
  }, [rows, search, statusFilter, typeFilter]);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({
      lightCode: row.lightCode,
      location: row.location,
      villageName: row.villageName,
      lightType: row.lightType,
      workingStatus: row.workingStatus,
      installationDate: row.installationDate || '',
      batteryStatus: row.batteryStatus || 'N/A',
      maintenanceStatus: row.maintenanceStatus,
      description: row.description || '',
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        batteryStatus: form.lightType === 'Solar' ? form.batteryStatus : 'N/A',
      };
      if (editing) {
        const updated = await lightApi.update(editing.id, payload);
        setRows((prev) => prev.map((r) => (r.id === editing.id ? updated : r)));
      } else {
        const created = await lightApi.create(payload);
        setRows((prev) => [created, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row) => {
    try {
      await lightApi.remove(row.id);
      setRows((prev) => prev.filter((r) => r.id !== row.id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Infrastructure Registry
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Street-Light Management ({filtered.length})
          </h1>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Plus size={17} /> Add New Street Light
          </button>
        )}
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
            placeholder="Search by location or Street Light ID…"
            className="h-10 w-full rounded-xl border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
          />
        </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-emerald-500 md:col-span-3"
        >
          <option value="">All Working Statuses</option>
          <option value="Working">Working</option>
          <option value="NON_WORKING">Non-Working (All Issues)</option>
          <option value="Damaged">Damaged</option>
          <option value="Under Maintenance">Under Maintenance</option>
          <option value="Proposed">Proposed</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-emerald-500 md:col-span-3"
        >
          <option value="">All Light Types</option>
          <option value="Solar">Solar</option>
          <option value="Conventional">Conventional</option>
        </select>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Loading street lights…
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <LampDesk size={30} className="mx-auto text-slate-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#0f1b38]">No street lights recorded</h2>
          <p className="mt-1 text-sm text-slate-500">
            {isAdmin
              ? 'Click "Add New Street Light" to register verified poles in Bhogapuram.'
              : 'No street-light inventory records match your filters.'}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Street Light ID</th>
                  <th className="px-4 py-3">Location &amp; Village</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Working Status</th>
                  <th className="px-4 py-3">Install Date</th>
                  <th className="px-4 py-3">Battery</th>
                  <th className="px-4 py-3">Maintenance</th>
                  {isAdmin && <th className="px-4 py-3 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5 font-display font-bold text-[#0f1b38]">
                      <div className="flex items-center gap-2">
                        <span>{row.lightCode}</span>
                        {row.isDemo && <DemoBadge />}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#0f1b38]">{row.location}</p>
                      <p className="text-xs text-slate-500">{row.villageName}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge value={row.lightType} />
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge value={row.workingStatus} />
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{row.installationDate || '—'}</td>
                    <td className="px-4 py-3.5">
                      {row.lightType === 'Solar' ? <StatusBadge value={row.batteryStatus} /> : 'N/A'}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge value={row.maintenanceStatus} />
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3.5">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(row)}
                            aria-label={`Edit ${row.lightCode}`}
                            className="grid size-9 place-items-center rounded-lg text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(row)}
                            aria-label={`Delete ${row.lightCode}`}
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

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-[#091124]/60 backdrop-blur-xs"
            aria-label="Close modal"
          />
          <form
            onSubmit={handleSave}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  {editing ? 'Update Inventory Record' : 'New Street Light'}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0f1b38]">
                  {editing ? `Edit ${editing.lightCode}` : 'Add Street Light'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Street Light ID *
                <input
                  required
                  value={form.lightCode}
                  onChange={(e) => setForm({ ...form, lightCode: e.target.value })}
                  placeholder="e.g., SL-BGP-001"
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Village Name *
                <input
                  required
                  value={form.villageName}
                  onChange={(e) => setForm({ ...form, villageName: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Location *
                <input
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Nearest road, landmark, or ward"
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Light Type *
                <select
                  value={form.lightType}
                  onChange={(e) => setForm({ ...form, lightType: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="Solar">Solar</option>
                  <option value="Conventional">Conventional</option>
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700">
                Working Status *
                <select
                  value={form.workingStatus}
                  onChange={(e) => setForm({ ...form, workingStatus: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="Working">Working</option>
                  <option value="Damaged">Damaged</option>
                  <option value="Under Maintenance">Under Maintenance</option>
                  <option value="Proposed">Proposed</option>
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700">
                Installation Date
                <input
                  type="date"
                  value={form.installationDate}
                  onChange={(e) => setForm({ ...form, installationDate: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Battery Status {form.lightType === 'Solar' ? '(Solar)' : '(N/A)'}
                <select
                  disabled={form.lightType !== 'Solar'}
                  value={form.lightType === 'Solar' ? form.batteryStatus : 'N/A'}
                  onChange={(e) => setForm({ ...form, batteryStatus: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500 disabled:bg-slate-100"
                >
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Poor">Poor</option>
                  <option value="Needs Replacement">Needs Replacement</option>
                  <option value="N/A">N/A</option>
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Maintenance Status *
                <select
                  value={form.maintenanceStatus}
                  onChange={(e) => setForm({ ...form, maintenanceStatus: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="Up to Date">Up to Date</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Description / Field Notes
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Wattage, pole height, shade conditions, or repair notes…"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {saving ? 'Saving…' : editing ? 'Save Changes' : 'Create Street Light'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
