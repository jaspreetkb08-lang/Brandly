import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Facebook,
  Instagram,
  Layers,
  Mail,
  MessageSquare,
  Sparkles,
  Youtube,
  Zap,
} from 'lucide-react';
import {
  BRAND_CLIENTS,
  CAPABILITIES,
  type CapabilityId,
  FAQ_ITEMS,
  HELP_CHANNELS,
  NAV_LINKS,
  PRICING_TIERS,
  SELECTED_WORK,
  type WorkItem,
} from './constants';
import { AuthModal } from './components/AuthModal';
import { BrandIcon, BrandlyEmblem } from './components/BrandMark';
import { CaseStudyModal } from './components/CaseStudyModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PresetNavLink } from './components/PresetNavLink';
import { applyPresetHashOnLoad } from './preset-site-routing';

const MARQUEE_ITEMS = [...BRAND_CLIENTS, ...BRAND_CLIENTS];

const APPROACH_PILLARS = [
  {
    icon: Zap,
    title: 'Senior-only craft',
    description:
      'Every workshop, concept, and line of code is handled directly by the leads you meet on day one.',
  },
  {
    icon: Layers,
    title: 'System-first thinking',
    description:
      'We build living component systems and clear design tokens so your team ships faster after launch.',
  },
  {
    icon: Sparkles,
    title: 'Built to convert',
    description:
      'Bold aesthetics backed by crisp information hierarchy, responsive speed, and sharp product storytelling.',
  },
];

export default function App() {
  const [activeCapabilityId, setActiveCapabilityId] = useState<CapabilityId>('strategy');
  const [billingMode, setBillingMode] = useState<'project' | 'monthly'>('project');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [authState, setAuthState] = useState<{
    open: boolean;
    mode: 'signup' | 'login';
    plan?: string;
  }>({ open: false, mode: 'signup' });

  const openAuth = (mode: 'signup' | 'login', plan?: string) => {
    setAuthState({ open: true, mode, plan });
  };

  useEffect(() => {
    applyPresetHashOnLoad();

    const syncHashToModal = () => {
      const hash = window.location.hash;
      if (hash === '#signup') setAuthState({ open: true, mode: 'signup' });
      if (hash === '#login') setAuthState({ open: true, mode: 'login' });
    };

    window.addEventListener('hashchange', syncHashToModal);
    return () => window.removeEventListener('hashchange', syncHashToModal);
  }, []);

  const activeCapability =
    CAPABILITIES.find((item) => item.id === activeCapabilityId) ?? CAPABILITIES[0];

  return (
    <div className="min-h-screen bg-obsidian text-alabaster">
      <Navbar onOpenAuth={(mode) => openAuth(mode)} />

      <main>
        <HeroSection onOpenAuth={(mode) => openAuth(mode)} />

        {/* Client Marquee */}
        <section
          aria-label="Trusted clients"
          className="border-y border-line bg-surface/60 py-7 overflow-hidden"
        >
          <div className="mx-auto mb-4 max-w-7xl px-5 md:px-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone">
              Trusted by ambitious product &amp; studio teams
            </p>
          </div>
          <div className="marquee-mask relative overflow-hidden">
            <div className="flex w-max animate-marquee items-center gap-4 hover:[animation-play-state:paused]">
              {MARQUEE_ITEMS.map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-obsidian/70 px-5 py-3.5 transition-colors hover:border-volt/40"
                >
                  <BrandIcon type={brand.icon} className="h-6 w-6 text-volt" />
                  <div className="leading-tight">
                    <p
                      className="text-sm font-semibold text-alabaster"
                      data-editable
                      data-preset-text={idx < BRAND_CLIENTS.length ? `client-${brand.icon}` : undefined}
                    >
                      {brand.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-stone">
                      {brand.sector}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                  01 / Manifesto
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold leading-[1.05] tracking-tight text-alabaster md:text-5xl">
                  Generic design blends in. We build brands with a point of view.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-stone">
                  Brandly is an independent creative studio partnering with founders and product
                  teams ready to look unmistakable. We pair sharp editorial direction with modern
                  engineering so your brand feels cohesive everywhere customers meet it.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {APPROACH_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-volt/40"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-elevated text-volt transition-transform group-hover:scale-105">
                      <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-alabaster">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Capabilities / Features */}
        <section
          id="features"
          className="scroll-mt-24 border-y border-line bg-surface/40 py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                  02 / Capabilities
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-alabaster md:text-5xl">
                  From thesis to launch day.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-stone">
                Select a discipline below to inspect deliverables, sprint pacing, and typical
                outcomes.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                {CAPABILITIES.map((cap) => {
                  const isActive = cap.id === activeCapability.id;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => setActiveCapabilityId(cap.id)}
                      className={`group flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-all ${
                        isActive
                          ? 'border-volt/60 bg-elevated shadow-[0_0_0_1px_rgba(200,255,62,0.18)]'
                          : 'border-line bg-obsidian/60 hover:border-stone/50 hover:bg-surface'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 font-mono text-xs ${
                            isActive ? 'text-volt' : 'text-stone'
                          }`}
                        >
                          {cap.index}
                        </span>
                        <div>
                          <p className="font-display text-lg font-bold text-alabaster">
                            {cap.title}
                          </p>
                          <p className="mt-1 text-xs text-stone">{cap.tagline}</p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-volt'
                            : 'text-stone/60 group-hover:translate-x-0.5 group-hover:text-alabaster'
                        }`}
                        aria-hidden
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-obsidian p-7 md:p-10">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-volt/30 bg-volt/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-volt">
                        Discipline {activeCapability.index}
                      </span>
                      <span className="font-mono text-xs text-stone">
                        Timeline: {activeCapability.timeline}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-3xl font-bold text-alabaster">
                      {activeCapability.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-stone">
                      {activeCapability.description}
                    </p>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      {activeCapability.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-alabaster/90"
                        >
                          <Check className="h-4 w-4 shrink-0 text-volt" strokeWidth={2.5} aria-hidden />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-stone">
                        Primary Outcome
                      </p>
                      <p className="mt-1 text-sm font-medium text-alabaster">
                        {activeCapability.outcome}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openAuth('signup', activeCapability.title)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-alabaster px-5 py-2.5 text-xs font-semibold text-obsidian transition-colors hover:bg-volt"
                    >
                      Inquire about {activeCapability.title}
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="scroll-mt-24 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                  03 / Selected Work
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-alabaster md:text-5xl">
                  Recent launches.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-stone">
                Click any project card to preview scope, creative direction, and measured impact.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SELECTED_WORK.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedWork(project)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface text-left transition-all hover:-translate-y-1 hover:border-stone/60"
                >
                  <div
                    className={`relative flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br ${project.accent} border-b border-line p-6 md:p-8`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-obsidian/65 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-alabaster backdrop-blur-sm">
                        {project.year}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian/65 text-alabaster transition-colors group-hover:border-volt group-hover:bg-volt group-hover:text-obsidian">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-obsidian/70 text-alabaster backdrop-blur-sm">
                          <BrandIcon type={project.icon} className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-display text-2xl font-bold text-alabaster">
                            {project.client}
                          </p>
                          <p className="font-mono text-[11px] text-alabaster/70">
                            {project.category}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6 md:p-8">
                    <p className="font-display text-xl font-semibold leading-snug text-alabaster">
                      {project.headline}
                    </p>
                    <div className="flex items-center justify-between border-t border-line pt-4">
                      <span className="font-mono text-xs text-stone">View case study</span>
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${project.chipColor}`}
                      >
                        {project.metric}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="scroll-mt-24 border-y border-line bg-surface/40 py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                  04 / Engagement Models
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-alabaster md:text-5xl">
                  Transparent scope, zero surprises.
                </h2>
              </div>

              <div className="inline-flex items-center rounded-full border border-line bg-obsidian p-1">
                <button
                  type="button"
                  onClick={() => setBillingMode('project')}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    billingMode === 'project'
                      ? 'bg-volt text-obsidian'
                      : 'text-stone hover:text-alabaster'
                  }`}
                >
                  Fixed Project
                </button>
                <button
                  type="button"
                  onClick={() => setBillingMode('monthly')}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    billingMode === 'monthly'
                      ? 'bg-volt text-obsidian'
                      : 'text-stone hover:text-alabaster'
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-3xl border p-7 md:p-8 ${
                    tier.featured
                      ? 'border-volt/60 bg-elevated shadow-[0_24px_70px_rgba(200,255,62,0.08)]'
                      : 'border-line bg-obsidian/80'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-alabaster">{tier.name}</h3>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                          tier.featured
                            ? 'bg-volt text-obsidian font-semibold'
                            : 'border border-line bg-surface text-stone'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    </div>

                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-extrabold tracking-tight text-alabaster">
                        {billingMode === 'project' ? tier.projectPrice : tier.monthlyPrice}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-stone">
                      {billingMode === 'project' ? tier.projectCadence : tier.monthlyCadence}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-stone">{tier.description}</p>

                    <ul className="mt-6 space-y-3 border-t border-line pt-6">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-alabaster/90">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              tier.featured ? 'text-volt' : 'text-stone'
                            }`}
                            strokeWidth={2.5}
                            aria-hidden
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openAuth('signup', tier.name)}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors ${
                      tier.featured
                        ? 'bg-volt text-obsidian hover:bg-volt-dim'
                        : 'border border-line bg-surface text-alabaster hover:border-volt/50 hover:text-volt'
                    }`}
                  >
                    {tier.cta}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-5 md:px-10">
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">05 / FAQ</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-alabaster md:text-5xl">
                Questions, answered cleanly.
              </h2>
            </div>

            <div className="mt-12 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen ? 'border-volt/50 bg-surface' : 'border-line bg-surface/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-base font-semibold text-alabaster md:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-stone transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-volt' : ''
                        }`}
                        aria-hidden
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-line/70 px-6 pt-4 pb-6 text-sm leading-relaxed text-stone md:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Help & CTA */}
        <section id="help" className="scroll-mt-24 pb-24 md:pb-32">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="relative overflow-hidden rounded-[2rem] border border-volt/30 bg-volt px-6 py-12 text-obsidian md:px-14 md:py-16">
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-obsidian/10 blur-3xl"
                aria-hidden
              />
              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-obsidian/70">
                    Ready when you are
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-tight md:text-5xl">
                    Let’s make your brand impossible to ignore.
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-obsidian/80 md:text-base">
                    Share your timeline and goals. We’ll respond with a crisp scope proposal and
                    available start dates within one business day.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openAuth('signup')}
                      className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-sm font-semibold text-alabaster transition-transform hover:scale-[1.02]"
                    >
                      Start your project
                      <ArrowRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('login')}
                      className="rounded-full border border-obsidian/25 bg-obsidian/10 px-6 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-obsidian/15"
                    >
                      Client login
                    </button>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  {HELP_CHANNELS.map((channel) => {
                    const icon =
                      'href' in channel ? (
                        <Mail className="h-4 w-4" aria-hidden />
                      ) : (
                        <MessageSquare className="h-4 w-4" aria-hidden />
                      );
                    const content = (
                      <>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-obsidian text-volt">
                          {icon}
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-obsidian/65">
                            {channel.label}
                          </p>
                          <p className="text-sm font-semibold text-obsidian">{channel.value}</p>
                          <p className="text-xs text-obsidian/70">{channel.detail}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-obsidian/70" aria-hidden />
                      </>
                    );

                    if ('href' in channel) {
                      return (
                        <a
                          key={channel.label}
                          href={channel.href}
                          className="flex items-center gap-4 rounded-2xl border border-obsidian/15 bg-white/45 p-4 backdrop-blur-sm transition-colors hover:bg-white/70"
                        >
                          {content}
                        </a>
                      );
                    }

                    return (
                      <button
                        key={channel.label}
                        type="button"
                        onClick={() => openAuth(channel.action)}
                        className="flex w-full items-center gap-4 rounded-2xl border border-obsidian/15 bg-white/45 p-4 backdrop-blur-sm transition-colors hover:bg-white/70"
                      >
                        {content}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line bg-surface/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex items-center gap-3">
            <BrandlyEmblem className="h-7 w-7" />
            <div>
              <p className="font-display text-lg font-bold text-alabaster">Brandly</p>
              <p className="font-mono text-[11px] text-stone">
                Independent Brand &amp; Digital Studio
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone">
            {NAV_LINKS.map((link) => (
              <PresetNavLink
                key={link.id}
                target={{ kind: 'section', id: link.id }}
                className="transition-colors hover:text-alabaster"
              >
                {link.label}
              </PresetNavLink>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#facebook"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-obsidian text-stone transition-colors hover:border-volt/50 hover:text-volt"
              data-editable
            >
              <Facebook className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href="#instagram"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-obsidian text-stone transition-colors hover:border-volt/50 hover:text-volt"
              data-editable
            >
              <Instagram className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href="#youtube"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-obsidian text-stone transition-colors hover:border-volt/50 hover:text-volt"
              data-editable
            >
              <Youtube className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
        <div className="border-t border-line/70 py-5 text-center font-mono text-[11px] text-stone/70">
          © 2026 Brandly Studio. All rights reserved.
        </div>
      </footer>

      <div id="signup" className="sr-only" aria-hidden />
      <div id="login" className="sr-only" aria-hidden />

      <AuthModal
        open={authState.open}
        mode={authState.mode}
        initialPlan={authState.plan}
        onModeChange={(mode) => setAuthState((prev) => ({ ...prev, mode }))}
        onClose={() => setAuthState((prev) => ({ ...prev, open: false, plan: undefined }))}
      />

      <CaseStudyModal
        item={selectedWork}
        onClose={() => setSelectedWork(null)}
        onStartSimilar={(label) => openAuth('signup', label)}
      />
    </div>
  );
}
