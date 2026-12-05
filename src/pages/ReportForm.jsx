import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, ImagePlus, Send, X } from 'lucide-react';
import { complaintApi } from '../services/api';

const CATEGORIES = [
  'Street Light Not Working',
  'Insufficient Brightness',
  'Damaged Street Light',
  'Power Interruption',
  'Battery Problem',
  'Other',
];

export default function ReportForm() {
  const [form, setForm] = useState({
    reporterName: '',
    location: '',
    category: '',
    description: '',
    reportDate: new Date().toISOString().slice(0, 10),
  });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Photo must be smaller than 5 MB.');
      return;
    }
    setError('');
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const clearPhoto = () => {
    setPhoto(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('reporterName', form.reporterName);
      fd.append('location', form.location);
      fd.append('category', form.category);
      fd.append('description', form.description);
      fd.append('reportDate', form.reportDate);
      if (photo) {
        fd.append('photo', photo);
      }
      await complaintApi.submit(fd);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm md:p-12">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
            <CheckCircle2 size={32} />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-[#0f1b38]">
            Problem Report Submitted
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Your report has been logged in the maintenance queue. Administrators can review the
            location, inspect any uploaded photo, assign priority, and track resolution.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setForm({
                  reporterName: '',
                  location: '',
                  category: '',
                  description: '',
                  reportDate: new Date().toISOString().slice(0, 10),
                });
                clearPhoto();
                setSubmitted(false);
              }}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f1b38] hover:bg-slate-50"
            >
              Report Another Issue
            </button>
            <Link
              to="/"
              className="rounded-xl bg-[#0f1b38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16264d]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#0f1b38]">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
          <AlertTriangle size={22} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Maintenance Reporting · Bhogapuram
          </p>
          <h1 className="font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Report a Street-Light Problem
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Help identify non-working poles, dim areas, power cuts, or battery faults.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Your Name (optional)
            <input
              value={form.reporterName}
              onChange={(e) => setForm({ ...form, reporterName: e.target.value })}
              placeholder="Leave blank to report anonymously"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            Date of Report *
            <input
              required
              type="date"
              value={form.reportDate}
              onChange={(e) => setForm({ ...form, reportDate: e.target.value })}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
            />
          </label>

          <label className="text-sm font-medium text-slate-700 sm:col-span-2">
            Location / Landmark *
            <input
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="e.g., Near Panchayat Office, Bhogapuram Main Road"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
            />
          </label>

          <label className="text-sm font-medium text-slate-700 sm:col-span-2">
            Problem Category *
            <select
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
            >
              <option value="">Select problem category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700 sm:col-span-2">
            Problem Description *
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the street-light fault, duration of outage, and safety impact…"
              className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-emerald-500"
            />
          </label>

          <div className="sm:col-span-2">
            <span className="block text-sm font-medium text-slate-700">Upload Photo (optional, max 5 MB)</span>
            {!preview ? (
              <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-7 text-center transition hover:border-emerald-500 hover:bg-emerald-50/40">
                <ImagePlus size={26} className="text-emerald-600" />
                <span className="mt-2 text-sm font-semibold text-[#0f1b38]">Click to attach a photo</span>
                <span className="mt-1 text-xs text-slate-500">PNG, JPG, or WEBP image of the damaged or dark pole</span>
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </label>
            ) : (
              <div className="relative mt-2 inline-block overflow-hidden rounded-2xl border border-slate-200">
                <img src={preview} alt="Issue preview" className="max-h-56 w-auto object-cover" />
                <button
                  type="button"
                  onClick={clearPhoto}
                  aria-label="Remove photo"
                  className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-[#091124]/80 text-white hover:bg-rose-600"
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-5">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            <Send size={16} /> {submitting ? 'Submitting…' : 'Submit Problem Report'}
          </button>
        </div>
      </form>
    </main>
  );
}
