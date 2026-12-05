import { useCallback, useEffect, useMemo, useState } from 'react';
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
import { Download, FileText, Printer } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { complaintApi, surveyApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const COLORS = ['#059669', '#e11d48', '#d97706', '#2563eb', '#6366f1', '#64748b'];

function groupCount(rows, field, options) {
  return options.map((name) => ({
    name,
    value: rows.filter((r) => String(r[field] || '').toLowerCase() === name.toLowerCase()).length,
  }));
}

export default function Analytics() {
  const { isAdmin } = useAuth();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [surveys, setSurveys] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [s, c] = await Promise.all([surveyApi.list(), complaintApi.list()]);
      setSurveys(s);
      setComplaints(c);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filteredSurveys = useMemo(() => {
    const loc = locationFilter.toLowerCase().trim();
    return surveys.filter((s) => {
      const ms = new Date(s.createdAt).getTime();
      if (from && ms < new Date(`${from}T00:00:00`).getTime()) return false;
      if (to && ms > new Date(`${to}T23:59:59`).getTime()) return false;
      if (loc && !s.villageArea.toLowerCase().includes(loc)) return false;
      return true;
    });
  }, [surveys, from, to, locationFilter]);

  const filteredComplaints = useMemo(() => {
    const loc = locationFilter.toLowerCase().trim();
    return complaints.filter((c) => {
      const ms = new Date(c.reportDate || c.createdAt).getTime();
      if (from && ms < new Date(`${from}T00:00:00`).getTime()) return false;
      if (to && ms > new Date(`${to}T23:59:59`).getTime()) return false;
      if (loc && !c.location.toLowerCase().includes(loc)) return false;
      return true;
    });
  }, [complaints, from, to, locationFilter]);

  const satisfaction = groupCount(filteredSurveys, 'satisfied', ['Yes', 'No', 'Unsure']);
  const availability = groupCount(filteredSurveys, 'allWorking', ['Yes', 'No', 'Unsure']);
  const nightSafety = groupCount(filteredSurveys, 'nightSafety', [
    'Very Safe',
    'Safe',
    'Neutral',
    'Unsafe',
    'Very Unsafe',
  ]);
  const solarAwareness = groupCount(filteredSurveys, 'solarAware', ['Yes', 'No', 'Unsure']);
  const solarSupport = groupCount(filteredSurveys, 'solarSupport', [
    'Strongly Support',
    'Support',
    'Neutral',
    'Oppose',
  ]);
  const problemCategories = groupCount(filteredComplaints, 'category', [
    'Street Light Not Working',
    'Insufficient Brightness',
    'Damaged Street Light',
    'Power Interruption',
    'Battery Problem',
    'Other',
  ]);

  const exportCsv = () => {
    if (!filteredSurveys.length) return;
    const headers = [
      'ID',
      'Resident Name',
      'Anonymous',
      'Age Group',
      'Gender',
      'Village/Area',
      'Satisfied',
      'All Working',
      'Insufficient Lighting',
      'Power Interruptions',
      'Night Safety',
      'Solar Aware',
      'Solar Support',
      'Suggestions',
      'Demo Record',
      'Submitted At',
    ];
    const esc = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
    const body = filteredSurveys.map((r) => [
      r.id,
      r.residentName || 'Anonymous',
      r.isAnonymous ? 'Yes' : 'No',
      r.ageGroup,
      r.gender || 'Not specified',
      r.villageArea,
      r.satisfied,
      r.allWorking,
      r.insufficientLighting,
      r.powerInterruptions,
      r.nightSafety,
      r.solarAware,
      r.solarSupport,
      r.suggestions,
      r.isDemo ? 'Yes' : 'No',
      r.createdAt,
    ]);
    const csv = [headers, ...body].map((row) => row.map(esc).join(',')).join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhogapuram-survey-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setTextColor(15, 27, 56);
    doc.text('Solar Street-Light Feasibility Study Report', 14, 18);

    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text('Community: Bhogapuram Village, Eluru, Andhra Pradesh', 14, 25);
    doc.text('Ramachandra College of Engineering (Autonomous) · Dept. of AI & Data Science', 14, 31);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 37);

    autoTable(doc, {
      startY: 44,
      head: [['Metric', 'Count']],
      body: [
        ['Total Survey Submissions (Filtered)', String(filteredSurveys.length)],
        ['Satisfied With Existing Lighting (Yes)', String(filteredSurveys.filter((s) => s.satisfied === 'Yes').length)],
        ['Experiencing Insufficient Night Lighting (Yes)', String(filteredSurveys.filter((s) => s.insufficientLighting === 'Yes').length)],
        ['Affected by Power Interruptions (Yes)', String(filteredSurveys.filter((s) => s.powerInterruptions === 'Yes').length)],
        ['Aware of Solar Street Lights (Yes)', String(filteredSurveys.filter((s) => s.solarAware === 'Yes').length)],
        ['Filtered Maintenance Complaints', String(filteredComplaints.length)],
      ],
      headStyles: { fillColor: [5, 150, 105] },
    });

    if (filteredSurveys.length > 0) {
      autoTable(doc, {
        startY: doc.lastAutoTable.finalY + 10,
        head: [['Area', 'Satisfied', 'Night Safety', 'Solar Support', 'Demo?']],
        body: filteredSurveys.slice(0, 40).map((s) => [
          s.villageArea,
          s.satisfied,
          s.nightSafety,
          s.solarSupport,
          s.isDemo ? 'DEMO' : 'Verified',
        ]),
        headStyles: { fillColor: [15, 27, 56] },
      });
    }

    doc.save(`bhogapuram-csp-report-${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Evidence &amp; Reporting
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Survey Analytics &amp; Reports
          </h1>
        </div>

        <div className="flex flex-wrap gap-2 no-print">
          {isAdmin ? (
            <>
              <button
                type="button"
                onClick={exportCsv}
                disabled={!filteredSurveys.length}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0f1b38] hover:bg-slate-50 disabled:opacity-50"
              >
                <Download size={15} /> Export Survey CSV
              </button>
              <button
                type="button"
                onClick={exportPdf}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <FileText size={15} /> Download PDF Report
              </button>
            </>
          ) : (
            <span className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
              Admin permissions required for CSV/PDF export
            </span>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0f1b38] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16264d]"
          >
            <Printer size={15} /> Print View
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Date & Location Filters */}
      <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-3 no-print">
        <label className="text-xs font-semibold text-slate-600">
          From Date
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm text-[#0f1b38]"
          />
        </label>
        <label className="text-xs font-semibold text-slate-600">
          To Date
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm text-[#0f1b38]"
          />
        </label>
        <label className="text-xs font-semibold text-slate-600">
          Filter by Village / Area
          <input
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            placeholder="e.g., Main Road, School…"
            className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm text-[#0f1b38]"
          />
        </label>
      </section>

      {/* Summary KPI Row */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {[
          ['Total Surveys', filteredSurveys.length],
          ['Satisfied (Yes)', filteredSurveys.filter((s) => s.satisfied === 'Yes').length],
          ['All Working (Yes)', filteredSurveys.filter((s) => s.allWorking === 'Yes').length],
          ['Low Light (Yes)', filteredSurveys.filter((s) => s.insufficientLighting === 'Yes').length],
          ['Solar Aware (Yes)', filteredSurveys.filter((s) => s.solarAware === 'Yes').length],
          ['Problem Reports', filteredComplaints.length],
        ].map(([label, val]) => (
          <div key={label} className="rounded-2xl border border-slate-200 border-l-4 border-l-emerald-600 bg-white p-4 shadow-xs">
            <p className="text-xs font-medium text-slate-500">{label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0f1b38]">{loading ? '—' : val}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-5 xl:grid-cols-2">
        <AnalyticsCard title="Community Satisfaction Analysis" empty={!filteredSurveys.length}>
          <PieBox data={satisfaction} />
        </AnalyticsCard>
        <AnalyticsCard title="Street-Light Availability Analysis" empty={!filteredSurveys.length}>
          <BarBox data={availability} color="#0f1b38" />
        </AnalyticsCard>
        <AnalyticsCard title="Night-Time Safety Analysis" empty={!filteredSurveys.length}>
          <BarBox data={nightSafety} color="#059669" />
        </AnalyticsCard>
        <AnalyticsCard title="Solar Energy Awareness Analysis" empty={!filteredSurveys.length}>
          <PieBox data={solarAwareness} />
        </AnalyticsCard>
        <AnalyticsCard title="Solar Installation Support" empty={!filteredSurveys.length}>
          <BarBox data={solarSupport} color="#10b981" />
        </AnalyticsCard>
        <AnalyticsCard title="Problem Category Analysis" empty={!filteredComplaints.length}>
          <BarBox data={problemCategories} color="#d97706" />
        </AnalyticsCard>
      </div>
    </div>
  );
}

function AnalyticsCard({ title, empty, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <h2 className="font-display text-base font-bold text-[#0f1b38]">{title}</h2>
      <div className="mt-4 h-[260px]">
        {empty ? (
          <div className="grid h-full place-items-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 text-center text-sm text-slate-500">
            No matching survey or report records for the selected filters.
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}

function PieBox({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={54} outerRadius={88} paddingAngle={3}>
          {data.map((entry, idx) => (
            <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

function BarBox({ data, color }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#475569' }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
        <Tooltip />
        <Bar dataKey="value" fill={color} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
