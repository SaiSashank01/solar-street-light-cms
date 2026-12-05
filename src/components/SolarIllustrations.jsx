export function HeroSolarIllustration() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#091124] via-[#0f1b38] to-[#0a2e26] p-6 text-white shadow-2xl md:p-8">
      <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 size-48 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Smart Village Grid
          </p>
          <p className="font-display text-lg font-semibold text-white">
            Bhogapuram Solar Street Light Concept
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          Auto Dusk-to-Dawn
        </span>
      </div>

      <svg
        viewBox="0 0 540 320"
        className="my-5 w-full rounded-2xl bg-[#070e1e]/80 p-2"
        role="img"
        aria-label="Illustration of a solar-powered LED street light illuminating a village road"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09132b" />
            <stop offset="100%" stopColor="#122749" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lightCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.58" />
            <stop offset="60%" stopColor="#10b981" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="540" height="320" rx="14" fill="url(#skyGrad)" />

        {/* Stars */}
        <circle cx="52" cy="42" r="1.5" fill="#cbd5e1" opacity="0.7" />
        <circle cx="115" cy="70" r="1.2" fill="#cbd5e1" opacity="0.5" />
        <circle cx="210" cy="34" r="1.6" fill="#cbd5e1" opacity="0.7" />
        <circle cx="485" cy="54" r="1.5" fill="#cbd5e1" opacity="0.6" />
        <circle cx="430" cy="112" r="1.2" fill="#cbd5e1" opacity="0.5" />

        {/* Sun energy source */}
        <circle cx="430" cy="68" r="56" fill="url(#sunGlow)" className="animate-pulse-glow" />
        <circle cx="430" cy="68" r="21" fill="#fbbf24" />
        <path
          d="M402 82 L310 105 M408 94 L322 115"
          stroke="#fbbf24"
          strokeWidth="1.8"
          strokeDasharray="5 5"
          opacity="0.75"
        />

        {/* Village skyline & trees */}
        <path d="M0 245 Q90 218 180 240 T380 236 T540 245 L540 320 L0 320 Z" fill="#0d2829" />
        <rect x="44" y="212" width="58" height="38" rx="3" fill="#132c4c" />
        <polygon points="38,212 73,188 108,212" fill="#1b3b63" />
        <rect x="65" y="226" width="12" height="24" fill="#09132b" />
        <rect x="49" y="224" width="10" height="10" rx="1" fill="#fde68a" opacity="0.85" />

        <rect x="415" y="216" width="70" height="36" rx="3" fill="#132c4c" />
        <polygon points="408,216 450,192 492,216" fill="#1b3b63" />
        <rect x="428" y="227" width="12" height="10" rx="1" fill="#fde68a" opacity="0.85" />
        <rect x="454" y="227" width="14" height="25" fill="#09132b" />

        {/* Village Road */}
        <rect x="0" y="250" width="540" height="70" fill="#0f172a" />
        <line x1="20" y1="285" x2="520" y2="285" stroke="#475569" strokeWidth="2.5" strokeDasharray="18 14" />

        {/* Illumination Cone */}
        <polygon points="212,135 128,278 308,278" fill="url(#lightCone)" />
        <ellipse cx="218" cy="278" rx="92" ry="14" fill="#fde68a" opacity="0.22" />

        {/* Street Light Pole */}
        <rect x="266" y="102" width="10" height="162" rx="4" fill="#94a3b8" />
        <rect x="258" y="252" width="26" height="14" rx="3" fill="#475569" />

        {/* Battery + Charge Controller Box */}
        <rect x="255" y="168" width="32" height="40" rx="5" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
        <rect x="262" y="177" width="18" height="10" rx="2" fill="#10b981" />
        <circle cx="271" cy="196" r="3" fill="#34d399" />

        {/* Mast Arm + LED Fixture */}
        <path d="M270 124 Q245 124 220 132" stroke="#cbd5e1" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="196" y="128" width="36" height="10" rx="5" fill="#e2e8f0" />
        <rect x="200" y="136" width="28" height="4" rx="2" fill="#fef08a" />

        {/* Solar Panel at Top */}
        <g transform="translate(244, 72) rotate(-14)">
          <rect x="0" y="0" width="66" height="34" rx="4" fill="url(#panelGrad)" stroke="#38bdf8" strokeWidth="2" />
          <line x1="22" y1="2" x2="22" y2="32" stroke="#60a5fa" strokeWidth="1" opacity="0.6" />
          <line x1="44" y1="2" x2="44" y2="32" stroke="#60a5fa" strokeWidth="1" opacity="0.6" />
          <line x1="2" y1="17" x2="64" y2="17" stroke="#60a5fa" strokeWidth="1" opacity="0.6" />
        </g>

        {/* Labels */}
        <g fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600">
          <rect x="148" y="54" width="84" height="22" rx="6" fill="#0f172a" stroke="#34d399" strokeOpacity="0.5" />
          <text x="190" y="69" textAnchor="middle" fill="#6ee7b7">PV Solar Panel</text>

          <rect x="298" y="174" width="106" height="24" rx="6" fill="#0f172a" stroke="#34d399" strokeOpacity="0.5" />
          <text x="351" y="190" textAnchor="middle" fill="#6ee7b7">LiFePO4 + MPPT</text>

          <rect x="96" y="116" width="88" height="22" rx="6" fill="#0f172a" stroke="#fbbf24" strokeOpacity="0.5" />
          <text x="140" y="131" textAnchor="middle" fill="#fde68a">LED Luminaire</text>
        </g>
      </svg>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
          <p className="font-display text-sm font-semibold text-emerald-300">Clean Solar</p>
          <p className="mt-0.5 text-[11px] text-slate-300">Zero grid outage impact</p>
        </div>
        <div className="rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
          <p className="font-display text-sm font-semibold text-emerald-300">Safe Nights</p>
          <p className="mt-0.5 text-[11px] text-slate-300">Brighter village streets</p>
        </div>
        <div className="rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
          <p className="font-display text-sm font-semibold text-emerald-300">Data Driven</p>
          <p className="mt-0.5 text-[11px] text-slate-300">Community-verified sites</p>
        </div>
      </div>
    </div>
  );
}

export function WorkingPrincipleDiagram() {
  const steps = [
    {
      step: '01',
      title: 'Sunlight',
      subtitle: 'Solar Irradiance',
      color: 'from-amber-400 to-orange-500',
      border: 'border-amber-200 bg-amber-50/70',
      desc: 'Daytime solar radiation reaches the photovoltaic array.',
    },
    {
      step: '02',
      title: 'Solar Panel',
      subtitle: 'PV Conversion',
      color: 'from-sky-500 to-blue-600',
      border: 'border-sky-200 bg-sky-50/70',
      desc: 'Converts sunlight into DC electrical power.',
    },
    {
      step: '03',
      title: 'Charge Controller',
      subtitle: 'MPPT / PWM Control',
      color: 'from-emerald-500 to-teal-600',
      border: 'border-emerald-200 bg-emerald-50/70',
      desc: 'Regulates voltage, prevents overcharge, and reads dusk/dawn sensor.',
    },
    {
      step: '04',
      title: 'Battery Storage',
      subtitle: 'LiFePO4 / Deep-Cycle',
      color: 'from-indigo-500 to-navy-800',
      border: 'border-indigo-200 bg-indigo-50/70',
      desc: 'Stores daytime energy for uninterrupted night operation.',
    },
    {
      step: '05',
      title: 'LED Street Light',
      subtitle: 'Automatic Illumination',
      color: 'from-emerald-600 to-green-700',
      border: 'border-green-200 bg-green-50/70',
      desc: 'Automatically switches ON at dusk to illuminate village streets.',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-5">
      {steps.map((item, idx) => (
        <div key={item.step} className="relative flex flex-col">
          <div className={`flex-1 rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${item.border}`}>
            <div className="flex items-center justify-between">
              <span className={`inline-flex size-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-xs font-bold text-white shadow-sm`}>
                {item.step}
              </span>
              {idx < steps.length - 1 && (
                <span className="hidden text-lg font-bold text-emerald-600 md:inline">→</span>
              )}
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-[#0f1b38]">{item.title}</h3>
            <p className="text-xs font-medium text-emerald-700">{item.subtitle}</p>
            <p className="mt-2 text-xs leading-5 text-slate-600">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
