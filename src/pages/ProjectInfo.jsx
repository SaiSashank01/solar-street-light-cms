import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Target,
  Users,
} from 'lucide-react';
import { activityApi } from '../services/api';
import { DemoBadge, StatusBadge } from '../components/StatusBadge';

const TEAM_MEMBERS = [
  { name: 'P. Sai Sashank', roll: '24ME1A5490' },
  { name: 'S. Bhaskar', roll: '24ME1A54A4' },
  { name: 'P. Sri Sai Manikanta', roll: '24ME1A54A8' },
  { name: 'R. Joshua Daniel', roll: '24ME1A54A1' },
  { name: 'Y. Pavan Kumar', roll: '24ME1A54D1' },
];

export default function ProjectInfo() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    activityApi.list().then(setActivities).catch(() => setActivities([]));
  }, []);

  const reportSections = [
    {
      title: 'Project Objectives',
      items: [
        'Identify poorly illuminated roads, lanes, and junctions in Bhogapuram Village.',
        'Document damaged, flickering, and non-working street lights for maintenance action.',
        'Evaluate how grid electricity interruptions impact night-time pedestrian and vehicle safety.',
        'Map suitable sun-exposed locations for autonomous solar LED street-light installation.',
        'Build awareness of renewable solar energy among village residents.',
      ],
    },
    {
      title: 'Project Activities',
      items: [
        'Field walks and baseline street-light inspections across Bhogapuram wards.',
        'Door-to-door and digital community perception surveys with residents.',
        'Logging maintenance complaints with photographic evidence and priority assignment.',
        'Technical feasibility study of solar panels, LiFePO4 batteries, and MPPT controllers.',
      ],
    },
    {
      title: 'Project Outcomes',
      items: [
        'Centralized full-stack digital inventory of Bhogapuram street lights and complaints.',
        'Quantitative analytics on community satisfaction, night safety, and solar awareness.',
        'Verified OpenStreetMap spatial tracking of existing, faulty, and proposed solar poles.',
        'Actionable CSV and PDF feasibility reports ready for Gram Panchayat submission.',
      ],
    },
    {
      title: 'Recommendations & Conclusion',
      items: [
        'Prioritize immediate repair of damaged fixtures along high-footfall junctions and school roads.',
        'Deploy off-grid solar LED street lights at dark stretches impacted by frequent power cuts.',
        'Schedule quarterly solar panel dust-cleaning and annual battery health checks.',
        'Solar LED street lighting offers a practical, energy-conserving, and safer future for Bhogapuram.',
      ],
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#0f1b38]">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
          Community Service Project (CSP)
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#0f1b38] sm:text-4xl">
          Solar Street-Light Feasibility Study: Analyzing Street Lighting and Night-Time Safety
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
          An academic &amp; community-driven initiative by students of Artificial Intelligence and Data
          Science to assess street lighting infrastructure and promote clean solar solutions in
          Bhogapuram Village.
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <Building2 size={18} className="text-emerald-600" />
            <p className="mt-2 text-xs text-slate-500">College</p>
            <p className="mt-0.5 text-sm font-bold text-[#0f1b38]">
              Ramachandra College of Engineering (Autonomous), Eluru
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <Target size={18} className="text-emerald-600" />
            <p className="mt-2 text-xs text-slate-500">Department</p>
            <p className="mt-0.5 text-sm font-bold text-[#0f1b38]">
              Artificial Intelligence and Data Science
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <MapPin size={18} className="text-emerald-600" />
            <p className="mt-2 text-xs text-slate-500">Community</p>
            <p className="mt-0.5 text-sm font-bold text-[#0f1b38]">
              Bhogapuram, Eluru, Andhra Pradesh
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <CalendarDays size={18} className="text-emerald-600" />
            <p className="mt-2 text-xs text-slate-500">Project Duration</p>
            <p className="mt-0.5 text-sm font-bold text-[#0f1b38]">25-05-2026 to 18-07-2026</p>
          </div>
        </div>
      </div>

      {/* Team & Guide */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Project Team</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0f1b38]">
              Students &amp; Faculty Guide
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-[#091124] px-5 py-3 text-white">
            <GraduationCap size={20} className="text-emerald-400" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-emerald-300">Faculty Guide</p>
              <p className="font-display text-sm font-bold">Mrs. G. Ramya Krishna</p>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={member.roll}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-50 font-display text-sm font-bold text-emerald-700">
                0{index + 1}
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#0f1b38]">{member.name}</p>
                <p className="text-xs font-medium text-slate-500">Roll No: {member.roll}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 p-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white">
              <Users size={20} />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#0f1b38]">Mrs. G. Ramya Krishna</p>
              <p className="text-xs font-medium text-emerald-700">Faculty Guide · Dept. of AI &amp; DS</p>
            </div>
          </div>
        </div>
      </section>

      {/* Report Sections */}
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        {reportSections.map((sec) => (
          <article key={sec.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="font-display text-lg font-bold text-[#0f1b38]">{sec.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {sec.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* Live Date-wise Project Activities */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Date-Wise Activity Log
            </p>
            <h2 className="font-display text-xl font-bold text-[#0f1b38]">
              Project Progress &amp; Field Milestones
            </h2>
          </div>
          <Link to="/activities" className="text-xs font-semibold text-emerald-700 hover:underline">
            Manage in Workspace →
          </Link>
        </div>

        {activities.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
            No field activities logged yet. Administrators can record date-wise CSP milestones from the
            Project Activities workspace.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {activities.map((act) => (
              <div
                key={act.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-[#0f1b38]">{act.title}</span>
                    {act.isDemo && <DemoBadge />}
                    <StatusBadge value={act.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {act.activityDate} · {act.category}
                    {act.leadMember ? ` · Lead: ${act.leadMember}` : ''}
                  </p>
                  {act.description && <p className="mt-1 text-xs text-slate-500">{act.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
