import { useCallback, useEffect, useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, MapPinOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import { locationApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { DemoBadge, StatusBadge } from '../components/StatusBadge';

const CONDITION_COLORS = {
  'Existing Working': '#10b981',
  'Non-Working': '#e11d48',
  'Poorly Illuminated': '#d97706',
  'Proposed Solar': '#2563eb',
};

const CONDITIONS = Object.keys(CONDITION_COLORS);

// General region viewport around Eluru / Bhogapuram (used only to center empty map; no invented markers)
const DEFAULT_REGION_VIEW = [16.7107, 81.0952];

function createMarkerIcon(condition) {
  const color = CONDITION_COLORS[condition] || '#64748b';
  return L.divIcon({
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    html: `<div style="width:20px;height:20px;border-radius:50%;background:${color};border:3px solid #ffffff;box-shadow:0 2px 10px rgba(9,17,36,0.4);"></div>`,
  });
}

function MapClickPicker({ enabled, onPick }) {
  useMapEvents({
    click(e) {
      if (!enabled) return;
      onPick(e.latlng.lat.toFixed(6), e.latlng.lng.toFixed(6));
    },
  });
  return null;
}

const EMPTY_FORM = {
  name: '',
  villageName: 'Bhogapuram',
  condition: 'Proposed Solar',
  latitude: '',
  longitude: '',
  verifiedBy: '',
  notes: '',
};

export default function LocationMap() {
  const { isAdmin, user } = useAuth();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCondition, setFilterCondition] = useState('');
  const [pickMode, setPickMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await locationApi.list();
      setLocations(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const visibleLocations = useMemo(() => {
    return locations.filter((l) => !filterCondition || l.condition === filterCondition);
  }, [locations, filterCondition]);

  const mapCenter = useMemo(() => {
    if (visibleLocations.length > 0) {
      return [Number(visibleLocations[0].latitude), Number(visibleLocations[0].longitude)];
    }
    return DEFAULT_REGION_VIEW;
  }, [visibleLocations]);

  const openAdd = (lat = '', lng = '') => {
    setEditing(null);
    setForm({
      ...EMPTY_FORM,
      latitude: lat,
      longitude: lng,
      verifiedBy: user?.name || '',
    });
    setPickMode(false);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({
      name: row.name,
      villageName: row.villageName,
      condition: row.condition,
      latitude: String(row.latitude),
      longitude: String(row.longitude),
      verifiedBy: row.verifiedBy || '',
      notes: row.notes || '',
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing) {
        const updated = await locationApi.update(editing.id, form);
        setLocations((prev) => prev.map((l) => (l.id === editing.id ? updated : l)));
      } else {
        const created = await locationApi.create(form);
        setLocations((prev) => [created, ...prev]);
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
      await locationApi.remove(id);
      setLocations((prev) => prev.filter((l) => l.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Spatial GIS · OpenStreetMap
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Bhogapuram Location Mapping
          </h1>
        </div>

        {isAdmin && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPickMode((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                pickMode
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-slate-300 bg-white text-[#0f1b38] hover:bg-slate-50'
              }`}
            >
              <MapPin size={16} /> {pickMode ? 'Click Map to Pin Location…' : 'Pick Coordinates on Map'}
            </button>
            <button
              type="button"
              onClick={() => openAdd()}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Plus size={16} /> Add Verified Coordinates
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Legend & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
          {CONDITIONS.map((cond) => (
            <span key={cond} className="inline-flex items-center gap-2">
              <span
                className="size-3.5 rounded-full border border-white shadow-xs"
                style={{ backgroundColor: CONDITION_COLORS[cond] }}
              />
              {cond}
            </span>
          ))}
        </div>

        <select
          value={filterCondition}
          onChange={(e) => setFilterCondition(e.target.value)}
          className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0f1b38]"
        >
          <option value="">Show All Marker Categories ({locations.length})</option>
          {CONDITIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Interactive Leaflet Map */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
        <MapContainer center={mapCenter} zoom={14} scrollWheelZoom={true}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapClickPicker
            enabled={pickMode && isAdmin}
            onPick={(lat, lng) => openAdd(lat, lng)}
          />
          {visibleLocations.map((loc) => (
            <Marker
              key={loc.id}
              position={[Number(loc.latitude), Number(loc.longitude)]}
              icon={createMarkerIcon(loc.condition)}
            >
              <Popup>
                <div className="min-w-[180px] space-y-1 text-xs">
                  <p className="font-bold text-[#0f1b38]">{loc.name}</p>
                  <p className="font-semibold" style={{ color: CONDITION_COLORS[loc.condition] }}>
                    {loc.condition}
                  </p>
                  <p className="text-slate-600">
                    {loc.latitude}, {loc.longitude}
                  </p>
                  {loc.verifiedBy && <p className="text-slate-500">Verified by: {loc.verifiedBy}</p>}
                  {loc.notes && <p className="text-slate-600">{loc.notes}</p>}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {!loading && locations.length === 0 && (
        <div className="flex items-start gap-4 rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-5">
          <MapPinOff size={24} className="mt-0.5 shrink-0 text-amber-700" />
          <div className="text-sm text-amber-900">
            <p className="font-bold">No verified street-light coordinates added yet</p>
            <p className="mt-1 text-xs leading-5">
              Per project guidelines, no synthetic coordinates are invented. Administrators can click
              <strong> &ldquo;Pick Coordinates on Map&rdquo;</strong> or{' '}
              <strong>&ldquo;Add Verified Coordinates&rdquo;</strong> after verifying actual GPS
              locations in Bhogapuram Village.
            </p>
          </div>
        </div>
      )}

      {/* Verified Locations Table */}
      {locations.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Location Name</th>
                  <th className="px-4 py-3">Condition</th>
                  <th className="px-4 py-3">Coordinates (Lat, Lng)</th>
                  <th className="px-4 py-3">Verified By</th>
                  <th className="px-4 py-3">Notes</th>
                  {isAdmin && <th className="px-4 py-3 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {visibleLocations.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5 font-semibold text-[#0f1b38]">
                      <div className="flex items-center gap-2">
                        <span>{row.name}</span>
                        {row.isDemo && <DemoBadge />}
                      </div>
                      <p className="text-xs font-normal text-slate-500">{row.villageName}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge value={row.condition} />
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                      {Number(row.latitude).toFixed(6)}, {Number(row.longitude).toFixed(6)}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{row.verifiedBy || '—'}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">{row.notes || '—'}</td>
                    {isAdmin && (
                      <td className="px-4 py-3.5">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(row)}
                            aria-label="Edit location"
                            className="grid size-9 place-items-center rounded-lg text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(row.id)}
                            aria-label="Delete location"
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

      {/* Add / Edit Location Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-[#091124]/60 backdrop-blur-xs"
            aria-label="Close modal"
          />
          <form onSubmit={handleSave} className="relative w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Verified Field Coordinates
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0f1b38]">
                  {editing ? 'Update Location' : 'Add Verified Location'}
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
              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Location Name / Landmark *
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Panchayat Office Junction"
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

              <label className="text-sm font-medium text-slate-700">
                Marker Condition *
                <select
                  value={form.condition}
                  onChange={(e) => setForm({ ...form, condition: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700">
                Latitude *
                <input
                  required
                  type="number"
                  step="any"
                  value={form.latitude}
                  onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                  placeholder="e.g., 16.710700"
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Longitude *
                <input
                  required
                  type="number"
                  step="any"
                  value={form.longitude}
                  onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                  placeholder="e.g., 81.095200"
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Verified By
                <input
                  value={form.verifiedBy}
                  onChange={(e) => setForm({ ...form, verifiedBy: e.target.value })}
                  placeholder="Team member / Field inspector name"
                  className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Field Notes
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Visibility status, sunlight exposure, or pole notes…"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-emerald-500"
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
                {saving ? 'Saving…' : editing ? 'Save Location' : 'Add Pin'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
