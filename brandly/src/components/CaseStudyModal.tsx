import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { WorkItem } from '../constants';
import { BrandIcon } from './BrandMark';

type CaseStudyModalProps = {
  item: WorkItem | null;
  onClose: () => void;
  onStartSimilar: (client: string) => void;
};

export function CaseStudyModal({ item, onClose, onStartSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`relative bg-gradient-to-br ${item.accent} border-b border-line p-8`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian/70 text-alabaster hover:border-volt hover:text-volt"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-obsidian/70 text-alabaster">
              <BrandIcon type={item.icon} className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-stone">
                {item.year} · {item.category}
              </p>
              <h3 className="font-display text-2xl font-bold text-alabaster">{item.client}</h3>
            </div>
          </div>

          <p className="mt-5 font-display text-xl leading-snug text-alabaster md:text-2xl">
            {item.headline}
          </p>
        </div>

        <div className="p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <span className="font-mono text-xs uppercase tracking-wider text-stone">
              Verified Impact
            </span>
            <span
              className={`rounded-full border px-3 py-1 font-mono text-xs font-medium ${item.chipColor}`}
            >
              {item.metric}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-stone md:text-base">{item.summary}</p>

          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-stone">Scope</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {item.scope.map((entry) => (
                <span
                  key={entry}
                  className="rounded-full border border-line bg-elevated px-3 py-1 text-xs text-alabaster/90"
                >
                  {entry}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-line px-5 py-2.5 text-xs font-medium text-alabaster hover:bg-elevated"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartSimilar(`${item.client}-style project`);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-xs font-semibold text-obsidian hover:bg-volt-dim"
            >
              Build something similar
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
