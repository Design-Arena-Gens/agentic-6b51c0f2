export default function Home() {
  const minerals = [
    {
      name: "Premium Clinker",
      headline: "The calibrated heart of cement",
      copy: "Produced to exacting Alite and Belite ratios, our clinker travels from kiln to quay without breaking provenance, ready to anchor mega-project pours from Lagos to London.",
      metrics: ["<1.2% MgO", "3.17 SG", "Absolute traceability"],
    },
    {
      name: "Metallurgical Coal",
      headline: "Enduring energy for industry",
      copy: "Blend-specific carbon strength, low ash, and logistics discipline keep the flames steady for kilns, smelters, and rolling mills that cannot afford fluctuation.",
      metrics: ["CSR 68+", "Ash <8%", "Multi-port redundancy"],
    },
    {
      name: "Select Bauxite",
      headline: "Ore that becomes possibility",
      copy: "Trihydrate-rich, impurity-light bauxite that feeds refineries where aluminum futures are decided, balancing liquidity with purity.",
      metrics: ["Al₂O₃ 52%+", "Reactive silica <2%", "Global blend options"],
    },
    {
      name: "Extra White Gypsum",
      headline: "The silent benchmark for finish",
      copy: "≥94% CaSO₄ purity refined for the dental, plaster, and architectural trades that see tint and set time as matters of trust.",
      metrics: ["≥94% CaSO₄", "Whiteness 92+ GE", "Medical-grade screening"],
    },
  ];

  const sequences = [
    {
      title: "Prologue — What Lies Beneath",
      detail:
        "Aerial macro transitions from tectonic strata to modern skylines, anchoring PSE CEMENT as the connective tissue between geology and global industry.",
    },
    {
      title: "Sequence I — Clinker | Pulse of Concrete",
      detail:
        "Infrared kiln interiors cross-cut with dam pours at dawn. Precision analytics overlay each scene, reinforcing relentless specification control.",
    },
    {
      title: "Sequence II — Coal | The Constant Flame",
      detail:
        "Nighttime rail convoys, thermal imaging of combustion chambers, and operators monitoring kilns in whisper-quiet control rooms.",
    },
    {
      title: "Sequence III — Bauxite | Aluminum Future",
      detail:
        "Drone passes through tropical mines into smelting lines, revealing how ore becomes aircraft-grade billets without breaking integrity.",
    },
    {
      title: "Sequence IV — Extra White Gypsum | Finishing Touch",
      detail:
        "Close-up realism of dental casts and architectural gypsum mouldings, highlighting pristine chroma and zero-contaminant handling.",
    },
    {
      title: "Finale — The Standard",
      detail:
        "Logistics choreography across oceans, ending in a quiet boardroom handover. No slogans—just the tacit understanding that excellence is earned.",
    },
  ];

  const disciplines = [
    {
      heading: "Cinematic Realism",
      points: [
        "Large-format sensor capture paired with polarized macro lenses to render mineral textures with tactile fidelity.",
        "Practical light sources—kiln glow, dawn fog, control room monitors—no artificial dramatization.",
      ],
    },
    {
      heading: "Geological Authenticity",
      points: [
        "On-location geologists articulate grade verification, matched with live assay readouts.",
        "GIS-informed transitions trace every shipment from quarry latitude to port longitude.",
      ],
    },
    {
      heading: "Quiet Authority",
      points: [
        "Measured narration by a seasoned materials engineer—low register, minimal adjectives.",
        "Sound design that privileges ambient resonance: conveyor hum, kiln roar, ocean swell.",
      ],
    },
  ];

  const deliverables = [
    {
      label: "Primary Film",
      value: "3:45 master cut in 4K HDR, multi-language captions",
    },
    {
      label: "Market Capsules",
      value: "4 x 45s vertical format modules segmented by mineral",
    },
    {
      label: "Investor Toolkit",
      value: "Executive briefing deck with cinematic stills + voiceover stems",
    },
    {
      label: "Launch Timeline",
      value: "8-week production runway | 3 continents | 2 narrative crews",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(94,234,212,0.12),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(148,163,184,0.18),_transparent_60%)]" />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32 pt-28 md:px-10 lg:px-16">
        <section className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div className="space-y-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-teal-200/70">
              The Standard · PSE CEMENT
            </span>
            <h1 className="text-balance text-4xl font-light leading-tight text-slate-100 md:text-5xl lg:text-6xl">
              In a world built on precision, everything begins with what lies
              beneath.
            </h1>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">
              This cinematic dossier escorts the viewer from origin strata to
              global delivery, positioning PSE CEMENT as the discreet trading
              partner trusted by the world&apos;s most demanding cement,
              aluminum, plaster, and dental operations.
            </p>
            <div className="grid gap-6 text-sm text-slate-300 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-[0_0_40px_-20px_rgba(15,118,110,0.7)]">
                <h2 className="text-xs uppercase tracking-[0.35em] text-teal-100/70">
                  Mission
                </h2>
                <p className="mt-3 text-base text-slate-200">
                  To codify PSE CEMENT as the quiet benchmark of mineral
                  reliability—earned through scale, purity, and discipline.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <h2 className="text-xs uppercase tracking-[0.35em] text-teal-100/70">
                  Format
                </h2>
                <p className="mt-3 text-base text-slate-200">
                  4K HDR master film + modular deliverables engineered for
                  investor rooms, trade floors, and private screenings.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 backdrop-blur">
            <h3 className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Statement of Intent
            </h3>
            <p className="text-pretty text-base leading-relaxed text-slate-200">
              “We will document four minerals without hyperbole, letting scale,
              assay, and logistics speak. The camera observes. Confidence comes
              not from volume, but from proof.”
            </p>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
              Director&apos;s Manifest · Draft 02
            </p>
          </div>
        </section>

        <section className="space-y-12">
          <header className="space-y-4">
            <h2 className="text-sm uppercase tracking-[0.4em] text-slate-400">
              The Four Pillars
            </h2>
            <p className="max-w-3xl text-pretty text-2xl text-slate-100">
              Each mineral is presented as a chapter—its extraction, verification,
              and delivery rendered with discipline to foreground purity and
              provenance.
            </p>
          </header>
          <div className="grid gap-6 lg:grid-cols-2">
            {minerals.map((mineral) => (
              <article
                key={mineral.name}
                className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/50 p-8 transition duration-500 hover:border-teal-500/60 hover:bg-slate-900/80"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-40">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.15),_transparent_65%)]" />
                </div>
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg uppercase tracking-[0.2em] text-teal-100">
                      {mineral.name}
                    </h3>
                    <span className="text-xs font-light uppercase tracking-[0.55em] text-slate-500">
                      Provenance
                    </span>
                  </div>
                  <p className="text-xl font-light text-slate-100">
                    {mineral.headline}
                  </p>
                  <p className="text-sm leading-6 text-slate-300">
                    {mineral.copy}
                  </p>
                  <ul className="flex flex-wrap gap-2 text-xs text-teal-100/80">
                    {mineral.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="rounded-full border border-teal-500/40 px-3 py-1"
                      >
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-12 rounded-3xl border border-slate-800 bg-slate-900/40 p-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Narrative Structure
            </h2>
            <p className="text-pretty text-2xl text-slate-100">
              A disciplined progression from origin to consequence—elevating
              PSE CEMENT&apos;s role without overt promotion.
            </p>
            <p className="text-sm leading-6 text-slate-300">
              Each sequence opens with geological truth, shifts through human
              ingenuity, and resolves with unseen impact. Motion graphics
              overlay only where necessary: assay tags, logistics routes, and
              compliance stamps.
            </p>
          </div>
          <div className="space-y-6">
            {sequences.map((sequence) => (
              <div
                key={sequence.title}
                className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-5 transition hover:border-teal-500/50"
              >
                <h3 className="text-xs uppercase tracking-[0.4em] text-slate-400">
                  {sequence.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {sequence.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-3">
          {disciplines.map((discipline) => (
            <div
              key={discipline.heading}
              className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/30 p-8"
            >
              <h3 className="text-sm uppercase tracking-[0.35em] text-slate-400">
                {discipline.heading}
              </h3>
              <ul className="space-y-4 text-sm leading-6 text-slate-300">
                {discipline.points.map((point) => (
                  <li key={point} className="relative pl-5">
                    <span className="absolute left-0 top-2 h-2 w-2 rounded-full bg-teal-400/70" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="grid gap-12 rounded-3xl border border-slate-800 bg-slate-900/30 p-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Look &amp; Sound
            </h2>
            <p className="text-pretty text-2xl text-slate-100">
              Tone notes for production partners—quiet intensity, surgical
              precision, global confidence.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-6">
              <h3 className="text-xs uppercase tracking-[0.4em] text-teal-100/80">
                Visual Palette
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>Graphite base tones punctuated with teal control-room accents.</li>
                <li>Mixed frame rates: 48fps for industrial sequences, 24fps for human moments.</li>
                <li>Data overlays in understated sans-serif, always justified to the edge.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-6">
              <h3 className="text-xs uppercase tracking-[0.4em] text-teal-100/80">
                Sonic Architecture
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>Low-tempo analog synth bed merged with field recordings.</li>
                <li>Voiceover captured on Neumann U87, mixed with minimal compression.</li>
                <li>Silence leveraged as punctuation; every cut breathes.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-slate-900/90 p-10">
          <header className="space-y-4">
            <h2 className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Delivery Blueprint
            </h2>
            <p className="max-w-3xl text-pretty text-2xl text-slate-100">
              A production schedule engineered for discretion, repeatability, and
              on-time release across continents.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {deliverables.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-6"
              >
                <h3 className="text-xs uppercase tracking-[0.4em] text-teal-200/80">
                  {item.label}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6 border-t border-slate-800/70 pt-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                Field Operations
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Secure access to Nigeria, Indonesia, Australia, and UAE hubs
                confirmed. Permitting calendar locked against regional holidays.
              </p>
            </div>
            <div className="rounded-full border border-teal-500/50 bg-teal-500/10 px-6 py-3 text-sm uppercase tracking-[0.4em] text-teal-100">
              Confidential Client Screeners: Week 7
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-6 border-t border-slate-900/60 pt-8 text-xs uppercase tracking-[0.35em] text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>PSE CEMENT · Global Commodities Division</div>
          <div>Production Partner: The Standard</div>
          <div>Confidential Treatment Required</div>
        </footer>
      </main>
    </div>
  );
}
