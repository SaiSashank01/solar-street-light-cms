import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Construction,
  Cpu,
  Lightbulb,
  Sun,
  SunMoon,
} from 'lucide-react';
import { WorkingPrincipleDiagram } from '../components/SolarIllustrations';

const COMPONENTS = [
  {
    icon: Sun,
    title: '1. Solar Panel (PV Module)',
    spec: 'Monocrystalline / Polycrystalline Silicon',
    desc: 'Captures daytime sunlight and converts solar radiation directly into DC electricity via the photovoltaic effect.',
  },
  {
    icon: BatteryCharging,
    title: '2. Rechargeable Battery',
    spec: 'LiFePO4 / Deep-Cycle SMF Battery',
    desc: 'Stores electrical energy generated during peak sunshine hours so the street light operates reliably for 10–12+ hours at night.',
  },
  {
    icon: Lightbulb,
    title: '3. LED Street Light',
    spec: 'High-Lumen Energy-Efficient LED',
    desc: 'Produces bright, focused road illumination with minimal wattage, long lifespan (50,000+ hrs), and weatherproof IP65 housing.',
  },
  {
    icon: Cpu,
    title: '4. Solar Charge Controller',
    spec: 'MPPT / PWM Regulation Circuit',
    desc: 'Protects the battery from overcharging and deep discharge while optimizing charging efficiency from the solar panel.',
  },
  {
    icon: SunMoon,
    title: '5. Automatic Light Sensor',
    spec: 'Dusk-to-Dawn Photocell / Voltage Trigger',
    desc: 'Automatically switches the LED ON at sunset and OFF at sunrise without needing manual village operators.',
  },
  {
    icon: Construction,
    title: '6. Street-Light Pole & Mounting',
    spec: 'Galvanized Iron (5m–7m Pole)',
    desc: 'Elevates the PV panel for shadow-free solar exposure and positions the LED luminaire to illuminate wide road stretches.',
  },
];

const BENEFITS = [
  ['Renewable Energy', 'Powered cleanly by abundant Andhra Pradesh sunlight with zero carbon emissions.'],
  ['Reduced Grid Dependence', 'Works independently during village power outages and evening voltage drops.'],
  ['Energy Conservation', 'High-efficacy LEDs plus smart dimming conserve stored energy across cloudy days.'],
  ['Improved Night-Time Visibility', 'Consistent white-light spread makes junctions, schools, and footpaths safer.'],
  ['Automatic Operation', 'Dusk-to-dawn sensing removes manual switching errors and late turn-ons.'],
  ['Lower Electricity Costs', 'Eliminates recurring monthly grid energy bills for the Gram Panchayat.'],
];

export default function SolarGuide() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#0f1b38]">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
          Renewable Energy Education
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1b38] sm:text-4xl">
          How Solar Street Lights Work
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Understanding the six core hardware components, energy flow, and community benefits of
          autonomous solar-powered LED street lighting for Bhogapuram Village.
        </p>
      </div>

      {/* Working Principle Flow */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Working Principle</p>
            <h2 className="font-display text-xl font-bold text-[#0f1b38]">
              Sunlight → Solar Panel → Charge Controller → Battery Storage → LED Street Light
            </h2>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Off-Grid Automatic Cycle
          </span>
        </div>
        <WorkingPrincipleDiagram />
      </section>

      {/* 6 Components */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-[#0f1b38]">Main Components Explained</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENTS.map((comp) => {
            const Icon = comp.icon;
            return (
              <article
                key={comp.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0f1b38]">{comp.title}</h3>
                    <p className="text-xs font-medium text-emerald-700">{comp.spec}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{comp.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mt-12 rounded-3xl bg-[#091124] p-6 text-white sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Community Impact</p>
            <h2 className="mt-1 font-display text-2xl font-bold">Benefits of Solar Street Lighting</h2>
          </div>
          <Link
            to="/survey"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#091124] hover:bg-emerald-400"
          >
            Share Community Feedback <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 text-emerald-300">
                <CheckCircle2 size={18} />
                <h3 className="font-display text-base font-bold text-white">{title}</h3>
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
