import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ClipboardList,
  Database,
  LampDesk,
  Lightbulb,
  LightbulbOff,
  MapPin,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { dashboardApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const PIE_COLORS = ['#059669', '#e11d48', '#d97706', '#2563eb', '#6366f1'];

export default function Dashboard() {
  const { isAdmin } = useAuth();
  const [summary, setSummary] = useState(null);
  const [includeDemo, setIncludeDemo] = useState(true);
  const [loading, setLoading] = useState(true);
  const [busyDemo, setBusyDemo] = useState(false);
  const [error, setError] = useState('');

  const loadSummary = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await dashboardApi.summary(includeDemo);
      setSummary(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [includeDemo]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  const handleLoadDemo = async () => {
    setBusyDemo(true);
    try {
      const res = await dashboardApi.loadDemo();
      setIncludeDemo(true);
      setSummary(res.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyDemo(false);
    }
  };

  const handleClearDemo = async () => {
    setBusyDemo(true);
    try {
      const res = await dashboardApi.clearDemo();
      setSummary(res.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyDemo(false);
    }
  };

  const totals = summary?.totals || {
    surveyResponses: 0,
    streetLights: 0,
    workingStreetLights: 0,
    nonWorkingStreetLights: 0,
    locationsRequiringLighting: 0,
    reportedMaintenanceIssues: 0,
  };

  const cards = [
    {
      label: 'Total Survey Responses',
      value: totals.surveyResponses,
      icon: ClipboardList,
      accent: 'border-l-emerald-600',
      badge: 'bg-emerald-50 text-emerald-700',
      to: '/surveys',
    },
    {
      label: 'Total Street Lights',
      value: totals.streetLights,
      icon: LampDesk,
      accent: 'border-l-[#0f1b38]',
      badge: 'bg-slate-100 text-[#0f1b38]',
      to: '/streetlights',
    },
    {
      label: 'Working Street Lights',
      value: totals.workingStreetLights,
      icon: Lightbulb,
      accent: 'border-l-emerald-500',
      badge: 'bg-emerald-50 text-emerald-700',
      to: '/streetlights',
    },
    {
      label: 'Non-Working Street Lights',
      value: totals.nonWorkingStreetLights,
      icon: LightbulbOff,
      accent: 'border-l-rose-500',
      badge: 'bg-rose-50 text-rose-700',
      to: '/streetlights',
    },
    {
      label: 'Locations Requiring Lighting',
      value: totals.locationsRequiringLighting,
      icon: MapPin,
      accent: 'border-l-amber-500',
      badge: 'bg-amber-50 text-amber-700',
      to: '/map',
    },
    {
      label: 'Reported Maintenance Issues',
      value: totals.reportedMaintenanceIssues,
      icon: AlertTriangle,
      accent: 'border-l-orange-500',
      badge: 'bg-orange-50 text-orange-700',
      to: '/complaints',
    },
  ];

  const charts = summary?.charts || {};
  const hasLightData = totals.streetLights > 0;
  const hasSurveyData = totals.surveyResponses > 0;

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Smart Energy Overview · Bhogapuram
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Community Lighting Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {summary?.hasDemoData && (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={includeDemo}
                onChange={(e) => setIncludeDemo(e.target.checked)}
                className="accent-emerald-600"
              />
              Include [DEMO] records
            </label>
          )}
          <button
            type="button"
            onClick={loadSummary}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0f1b38] hover:bg-slate-50"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          {isAdmin && (
            summary?.hasDemoData ? (
              <button
                type="button"
                onClick={handleClearDemo}
                disabled={busyDemo}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
              >
                <Trash2 size={15} /> Clear Demo Data
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLoadDemo}
                disabled={busyDemo}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <Database size={15} /> {busyDemo ? 'Loading…' : 'Load Viva Demo Data'}
              </button>
            )
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {summary?.hasDemoData && includeDemo ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Demonstration Mode Active:</strong> Sample records labelled <code>[DEMO]</code> are
          included for project review and viva demonstration. They do not represent actual Bhogapuram
          survey findings. You can toggle or clear demo records anytime.
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
          <strong>Verified Database Mode:</strong> All metrics start at zero until real community
          surveys, street-light records, verified coordinates, or maintenance reports are submitted.
          {isAdmin && ' Need sample records for viva walkthrough? Click "Load Viva Demo Data".'}
        </div>
      )}

      {/* 6 Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className={`flex items-start justify-between rounded-2xl border border-slate-200 border-l-4 ${card.accent} bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {card.label}
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-[#0f1b38]">
                  {loading ? '—' : card.value}
                </p>
              </div>
              <span className={`grid size-11 place-items-center rounded-xl ${card.badge}`}>
                <Icon size={20} />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Visual Analytics */}
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartPanel title="Working vs Non-Working Street Lights" empty={!hasLightData}>
          <PieChartBox data={charts.workingVsNonWorking || []} />
        </ChartPanel>

        <ChartPanel title="Street-Light Condition Breakdown" empty={!hasLightData}>
          <BarChartBox data={charts.lightConditions || []} color="#0f1b38" />
        </ChartPanel>

        <ChartPanel title="Community Satisfaction" empty={!hasSurveyData}>
          <PieChartBox data={charts.communitySatisfaction || []} />
        </ChartPanel>

        <ChartPanel title="Night-Time Safety Feedback" empty={!hasSurveyData}>
          <BarChartBox data={charts.nightSafetyFeedback || []} color="#059669" />
        </ChartPanel>

        <ChartPanel title="Solar Energy Awareness Statistics" empty={!hasSurveyData}>
          <PieChartBox data={charts.solarAwareness || []} />
        </ChartPanel>

        <ChartPanel title="Solar Installation Community Support" empty={!hasSurveyData}>
          <BarChartBox data={charts.solarSupport || []} color="#10b981" />
        </ChartPanel>
      </div>
    </div>
  );
}

function ChartPanel({ title, empty, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <h2 className="font-display text-base font-bold text-[#0f1b38]">{title}</h2>
      <div className="mt-4 h-[270px]">
        {empty ? (
          <div className="grid h-full place-items-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 text-center text-sm text-slate-500">
            No records yet — add real entries or load clearly-marked demo data to visualize this chart.
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}

function PieChartBox({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={56}
          outerRadius={92}
          paddingAngle={3}
        >
          {data.map((entry, idx) => (
            <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

function BarChartBox({ data, color }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
        <Tooltip />
        <Bar dataKey="value" fill={color} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
