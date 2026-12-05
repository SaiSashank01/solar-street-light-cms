import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  Lightbulb,
  Mail,
  MapPin,
  Moon,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Wrench,
  ZapOff,
} from 'lucide-react';
import { HeroSolarIllustration } from '../components/SolarIllustrations';
import { contactApi } from '../services/api';

export default function Home() {
  const [contact, setContact] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactError('');
    setSending(true);
    try {
      await contactApi.send(contact);
      setContactSent(true);
      setContact({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setContactError(err.message);
    } finally {
      setSending(false);
    }
  };

  const problems = [
    {
      icon: Moon,
      title: 'Poorly Illuminated Roads',
      desc: 'Several village lanes, junctions, and outer stretches lack sufficient lighting after dusk.',
    },
    {
      icon: Wrench,
      title: 'Damaged & Non-Working Lights',
      desc: 'Existing conventional bulbs and poles suffer from physical damage and burnt-out fixtures.',
    },
    {
      icon: ZapOff,
      title: 'Electricity Interruptions',
      desc: 'Grid voltage fluctuations and evening power cuts leave streets dark when visibility matters most.',
    },
    {
      icon: ShieldCheck,
      title: 'Night-Time Safety Concerns',
      desc: 'Reduced visibility increases accident risks and makes walking difficult for women, students, and elders.',
    },
    {
      icon: AlertTriangle,
      title: 'Maintenance Delays',
      desc: 'Absence of a centralized reporting and tracking log delays timely street-light repairs.',
    },
    {
      icon: Compass,
      title: 'Solar Siting Gaps',
      desc: 'Need to map high-priority stretches with clear sunlight exposure for solar LED installation.',
    },
  ];

  const objectives = [
    'Conduct structured community surveys across Bhogapuram to understand lighting satisfaction and safety.',
    'Audit existing street lights and document non-working poles, power outages, and maintenance needs.',
    'Map verified lighting gaps and identify priority locations suitable for solar LED street lights.',
    'Promote renewable energy conservation and community awareness of automatic solar lighting.',
  ];

  const benefits = [
    '100% renewable solar energy with zero daytime grid consumption.',
    'Reliable dusk-to-dawn illumination even during grid power cuts.',
    'Energy-efficient LED luminaires with lower recurring electricity bills.',
    'Automatic light sensors eliminate manual switching delays.',
    'Safer evening travel for residents, schoolchildren, and elderly citizens.',
    'Low-maintenance modular components (PV panel, LiFePO4 battery, MPPT controller).',
  ];

  return (
    <main className="animate-fade-up">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-emerald-50/35 to-[#f8fafc]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
              <Sun size={14} className="text-emerald-600" />
              Community Service Project · Bhogapuram, Eluru, AP
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-[#0f1b38] sm:text-5xl">
              Solar Street Light{' '}
              <span className="text-emerald-600">Community Management</span> &amp; Feasibility System
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              A smart community energy platform built for <strong>Bhogapuram Village</strong> (approx.
              population 1,800) to document street-lighting gaps, track maintenance issues, and evaluate
              clean solar-powered LED street lights.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/dashboard"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0f1b38] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#16264d]"
              >
                Explore Dashboard <ArrowRight size={17} />
              </Link>
              <Link
                to="/survey"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <ClipboardList size={17} /> Submit Street-Light Survey
              </Link>
              <Link
                to="/report"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0f1b38] transition hover:border-emerald-500 hover:text-emerald-700"
              >
                <AlertTriangle size={17} className="text-amber-600" /> Report a Street-Light Problem
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              <div>
                <p className="font-display text-xl font-bold text-[#0f1b38]">~1,800</p>
                <p className="text-xs text-slate-500">Village Population</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-emerald-600">Solar LED</p>
                <p className="text-xs text-slate-500">Proposed Solution</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#0f1b38]">RCE Eluru</p>
                <p className="text-xs text-slate-500">AI &amp; Data Science CSP</p>
              </div>
            </div>
          </div>

          <HeroSolarIllustration />
        </div>
      </section>

      {/* About Our Project */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-12 md:p-10">
          <div className="md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">About Our Project</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
              Improving Night-Time Visibility &amp; Community Safety in Bhogapuram
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              In rural and semi-urban communities like Bhogapuram Village (Eluru District, Andhra Pradesh),
              reliable street lighting is vital for safe evening commuting, agricultural movement, and
              community well-being. Our study combines citizen feedback, field inspections, and spatial
              mapping to replace unreliable grid-dependent bulbs with sustainable solar LED street lights.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/project"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
              >
                View full academic CSP details <ArrowRight size={15} />
              </Link>
              <Link
                to="/solar"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f1b38] hover:underline"
              >
                How solar street lights work <ArrowRight size={15} />
              </Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:col-span-5">
            {[
              ['Population Served', '~1,800 Residents', Users],
              ['Study Duration', '25 May – 18 Jul 2026', Clock],
              ['Primary Focus', 'Night Safety & Solar', ShieldCheck],
              ['Location', 'Bhogapuram, Eluru', MapPin],
            ].map(([label, value, Icon]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-4">
                <Icon size={18} className="text-emerald-600" />
                <p className="mt-2 text-xs text-slate-500">{label}</p>
                <p className="font-display text-sm font-bold text-[#0f1b38]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problems Identified in Bhogapuram */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">Field Assessment</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
            Street-Lighting Problems Identified in Bhogapuram
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Six key lighting and safety challenges targeted by our Community Service Project.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={21} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0f1b38]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Proposed Solar Solution */}
      <section className="my-12 bg-[#091124] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Sparkles size={14} /> Our Proposed Solar Solution
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight">
                Autonomous Solar-Powered LED Street Lighting
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                Instead of relying exclusively on grid power lines prone to evening interruptions, each
                recommended pole integrates high-efficiency photovoltaic panels, deep-cycle rechargeable
                batteries, intelligent charge controllers, and automatic dusk-to-dawn sensors.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/solar"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#091124] transition hover:bg-emerald-400"
                >
                  Explore Component Architecture <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                [Sun, 'Solar PV Panel', 'Harvests daytime sunlight cleanly without grid dependency.'],
                [BatteryCharging, 'Battery Storage', 'Stores backup energy for reliable all-night lighting.'],
                [Lightbulb, 'High-Lumen LED', 'Delivers bright, uniform street illumination with low power draw.'],
                [Clock, 'Automatic Sensor & Controller', 'Turns lights ON at sunset and OFF at sunrise automatically.'],
              ].map(([Icon, title, desc]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <Icon size={22} className="text-emerald-400" />
                  <h3 className="mt-3 font-display text-base font-bold text-white">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Objectives, Benefits & Community Safety */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Project Objectives</p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#0f1b38]">What We Aim to Achieve</h3>
            <ul className="mt-4 space-y-3">
              {objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                  <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Key Advantages</p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#0f1b38]">Benefits of Solar Street Lights</h3>
            <ul className="mt-4 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                  <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-emerald-700 to-[#0f1b38] p-6 text-white shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <ShieldCheck size={14} /> Community Safety Notice
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">Safer Streets After Dark</h3>
              <p className="mt-3 text-sm leading-6 text-emerald-50/90">
                Well-lit village roads reduce evening road accidents, deter hazards near canal bunds and
                bus stops, and build confidence for residents commuting at night.
              </p>
              <div className="mt-5 rounded-xl bg-white/10 p-4 text-xs leading-5 text-emerald-50">
                Notice a broken bulb, dark junction, or flickering pole in Bhogapuram? Report it
                immediately with a photo so administrators can prioritize maintenance.
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <Link
                to="/report"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0f1b38] hover:bg-emerald-50"
              >
                Report a Street-Light Problem <ArrowRight size={15} />
              </Link>
              <Link
                to="/survey"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Take the Resident Survey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">Contact &amp; Support</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0f1b38] sm:text-3xl">
              Connect With the CSP Project Team
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Residents, panchayat representatives, and faculty reviewers can reach out regarding
              survey drives, street-light coordinates, or maintenance coordination in Bhogapuram.
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold text-[#0f1b38]">Study Community</p>
                  <p className="text-slate-600">Bhogapuram Village, Eluru, Andhra Pradesh, India</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold text-[#0f1b38]">Academic Department</p>
                  <p className="text-slate-600">
                    Dept. of AI &amp; Data Science, Ramachandra College of Engineering (Autonomous), Eluru
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleContactSubmit}
              className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs"
            >
              {contactSent && (
                <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                  <CheckCircle2 size={18} /> Thank you! Your message has been saved for the project team.
                </div>
              )}
              {contactError && (
                <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {contactError}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold text-slate-700">
                  Your Name *
                  <input
                    required
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    placeholder="Enter your name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                  />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Email or Phone
                  <input
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    placeholder="Optional contact info"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                  />
                </label>
                <label className="text-xs font-semibold text-slate-700 sm:col-span-2">
                  Subject *
                  <input
                    required
                    value={contact.subject}
                    onChange={(e) => setContact({ ...contact, subject: e.target.value })}
                    placeholder="e.g., Street light feedback for Ward 2"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                  />
                </label>
                <label className="text-xs font-semibold text-slate-700 sm:col-span-2">
                  Message *
                  <textarea
                    required
                    rows={3}
                    value={contact.message}
                    onChange={(e) => setContact({ ...contact, message: e.target.value })}
                    placeholder="Write your query or suggestion…"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm outline-none focus:border-emerald-500"
                  />
                </label>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f1b38] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#16264d] disabled:opacity-60"
                >
                  <Send size={15} /> {sending ? 'Sending…' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
