import { useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { HERO_VIDEO_URL, STUDIO_METRICS } from '../constants';
import { PresetNavLink } from './PresetNavLink';

type HeroSectionProps = {
  onOpenAuth: (mode: 'signup' | 'login') => void;
};

export function HeroSection({ onOpenAuth }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="top"
      className="studio-grid relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-volt/10 blur-[140px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-40 -left-40 h-[420px] w-[420px] rounded-full bg-alabaster/[0.04] blur-[120px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-volt">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" aria-hidden />
              <span>Booking Q1 2027 · 2 slots remaining</span>
            </div>

            <h1
              className="mt-6 font-display text-[clamp(2.75rem,6.4vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-alabaster"
              data-editable
              data-preset-text="hero-headline"
            >
              Brands built to{' '}
              <span className="relative inline-block text-volt">
                outlast
                <svg
                  viewBox="0 0 260 14"
                  className="absolute -bottom-1 left-0 w-full text-volt/60"
                  aria-hidden
                >
                  <path
                    d="M2 10 Q130 0 258 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              the feed.
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-relaxed text-stone md:text-lg"
              data-editable
              data-preset-text="hero-bio"
            >
              We craft sharp brand identities, scalable design systems, and flagship digital
              experiences for ambitious teams — moving from rough strategy to launch-ready worlds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="group inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 text-sm font-semibold text-obsidian transition-all hover:bg-volt-dim"
                data-editable
                data-preset-text="hero-cta"
              >
                Start today
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2.25}
                  aria-hidden
                />
              </button>
              <PresetNavLink
                target={{ kind: 'section', id: 'work' }}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-medium text-alabaster transition-colors hover:border-stone/60 hover:bg-elevated"
              >
                Explore selected work
              </PresetNavLink>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
              {STUDIO_METRICS.map((metric, idx) => (
                <div key={metric.label}>
                  <p
                    className="font-display text-2xl font-bold tracking-tight text-alabaster md:text-3xl"
                    data-editable
                    data-preset-text={
                      idx === 0
                        ? 'hero-stat-brands'
                        : idx === 1
                          ? 'hero-stat-years'
                          : undefined
                    }
                  >
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-alabaster/80">{metric.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-stone">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[11px] text-stone">
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-volt" aria-hidden />
                  SHOWREEL_2026.MP4
                </span>
                <span className="rounded bg-elevated px-2 py-0.5 text-[10px] text-alabaster/80">
                  4K · 60FPS
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian sm:aspect-[16/11] lg:aspect-[4/5]">
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  src={HERO_VIDEO_URL}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Brandly studio showreel"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/15 to-obsidian/30"
                  aria-hidden
                />

                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                  <div className="rounded-2xl border border-white/10 bg-obsidian/70 px-4 py-3 backdrop-blur-md">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-volt">
                      Featured Launch
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-alabaster">
                      Identity systems in motion
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-obsidian/75 text-alabaster backdrop-blur-md transition-colors hover:border-volt hover:text-volt"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-[1px]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute showreel' : 'Mute showreel'}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-obsidian/75 text-alabaster backdrop-blur-md transition-colors hover:border-volt hover:text-volt"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
