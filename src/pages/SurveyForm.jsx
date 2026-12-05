import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ClipboardList, Send } from 'lucide-react';
import { surveyApi } from '../services/api';

const INITIAL_FORM = {
  residentName: '',
  ageGroup: '',
  gender: '',
  villageArea: '',
  satisfied: '',
  allWorking: '',
  insufficientLighting: '',
  powerInterruptions: '',
  nightSafety: '',
  solarAware: '',
  solarSupport: '',
  suggestions: '',
};

const YES_NO_UNSURE = ['Yes', 'No', 'Unsure'];

export default function SurveyForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await surveyApi.submit(form);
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
            Survey Response Saved Successfully
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Thank you for sharing your feedback for Bhogapuram Village. Your response has been saved to
            the database and immediately reflected in the analytics dashboard.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_FORM);
                setSubmitted(false);
              }}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f1b38] hover:bg-slate-50"
            >
              Submit Another Response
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
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#0f1b38]">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
          <ClipboardList size={22} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Community Survey · Bhogapuram
          </p>
          <h1 className="font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Street-Lighting &amp; Night-Time Safety Survey
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Anonymous submissions are supported — you can leave your name and gender blank.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        <section>
          <h2 className="font-display text-lg font-bold text-[#0f1b38]">
            1. Resident Details <span className="text-xs font-normal text-slate-500">(Anonymous Allowed)</span>
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Resident Name (optional)
              <input
                value={form.residentName}
                onChange={(e) => update('residentName', e.target.value)}
                placeholder="Leave blank to submit anonymously"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              Age Group *
              <select
                required
                value={form.ageGroup}
                onChange={(e) => update('ageGroup', e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
              >
                <option value="">Select age group</option>
                {['Under 18', '18-30', '31-45', '46-60', '60+'].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-slate-700">
              Gender (optional)
              <select
                value={form.gender}
                onChange={(e) => update('gender', e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
              >
                <option value="">Prefer not to say</option>
                {['Female', 'Male', 'Other', 'Prefer not to say'].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-slate-700">
              Village / Area in Bhogapuram *
              <input
                required
                value={form.villageArea}
                onChange={(e) => update('villageArea', e.target.value)}
                placeholder="e.g., Main Road, School Lane, Temple Street"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
              />
            </label>
          </div>
        </section>

        <section className="space-y-5 border-t border-slate-200 pt-6">
          <h2 className="font-display text-lg font-bold text-[#0f1b38]">2. Existing Street-Lighting Experience</h2>

          {[
            ['satisfied', 'Are you satisfied with existing street lighting?'],
            ['allWorking', 'Are all street lights working properly?'],
            ['insufficientLighting', 'Do you experience insufficient lighting at night?'],
            ['powerInterruptions', 'Do power interruptions affect street lighting?'],
            ['solarAware', 'Are you aware of solar street lights?'],
          ].map(([key, question]) => (
            <fieldset key={key} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <legend className="px-1 text-sm font-semibold text-[#0f1b38]">{question} *</legend>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {YES_NO_UNSURE.map((option) => (
                  <label
                    key={option}
                    className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border px-4 text-sm font-medium transition ${
                      form[key] === option
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <input
                      required
                      type="radio"
                      name={key}
                      value={option}
                      checked={form[key] === option}
                      onChange={() => update(key, option)}
                      className="accent-emerald-600"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </section>

        <section className="grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            How safe do you feel travelling at night? *
            <select
              required
              value={form.nightSafety}
              onChange={(e) => update('nightSafety', e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
            >
              <option value="">Select safety level</option>
              {['Very Safe', 'Safe', 'Neutral', 'Unsafe', 'Very Unsafe'].map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            Would you support solar street-light installation? *
            <select
              required
              value={form.solarSupport}
              onChange={(e) => update('solarSupport', e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
            >
              <option value="">Select your preference</option>
              {['Strongly Support', 'Support', 'Neutral', 'Oppose'].map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700 sm:col-span-2">
            Additional Suggestions
            <textarea
              rows={4}
              value={form.suggestions}
              onChange={(e) => update('suggestions', e.target.value)}
              placeholder="Mention dark stretches, damaged poles, or locations needing solar lights…"
              className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-emerald-500"
            />
          </label>
        </section>

        <div className="flex flex-col-reverse items-center justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row">
          <p className="text-xs text-slate-500">Fields marked * are required. Stored securely in the CSP database.</p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60 sm:w-auto"
          >
            <Send size={16} /> {submitting ? 'Submitting…' : 'Submit Survey'}
          </button>
        </div>
      </form>
    </main>
  );
}
