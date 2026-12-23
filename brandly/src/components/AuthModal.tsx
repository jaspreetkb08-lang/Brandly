import { type FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { BrandlyEmblem } from './BrandMark';

type AuthModalProps = {
  open: boolean;
  mode: 'signup' | 'login';
  initialPlan?: string;
  onModeChange: (mode: 'signup' | 'login') => void;
  onClose: () => void;
};

export function AuthModal({
  open,
  mode,
  initialPlan,
  onModeChange,
  onClose,
}: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [mode, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-stone transition-colors hover:text-alabaster"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <BrandlyEmblem className="h-7 w-7" />
          <span className="font-display text-lg font-bold text-alabaster">Brandly</span>
        </div>

        <div className="mt-6 grid grid-cols-2 rounded-full border border-line bg-obsidian p-1">
          <button
            type="button"
            onClick={() => onModeChange('signup')}
            className={`rounded-full py-2 text-xs font-semibold transition-colors ${
              mode === 'signup' ? 'bg-volt text-obsidian' : 'text-stone hover:text-alabaster'
            }`}
          >
            Start Project
          </button>
          <button
            type="button"
            onClick={() => onModeChange('login')}
            className={`rounded-full py-2 text-xs font-semibold transition-colors ${
              mode === 'login' ? 'bg-volt text-obsidian' : 'text-stone hover:text-alabaster'
            }`}
          >
            Log In
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-volt/30 bg-volt/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-volt" aria-hidden />
            <h3 className="mt-3 font-display text-xl font-bold text-alabaster">
              {mode === 'signup' ? 'Brief received' : 'Magic link sent'}
            </h3>
            <p className="mt-2 text-sm text-stone">
              {mode === 'signup'
                ? `Thanks${name ? `, ${name}` : ''}. We'll send a tailored kickoff note to ${email} within one business day.`
                : `Check ${email} for your one-time sign-in link to the Brandly client portal.`}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-alabaster px-6 py-2.5 text-xs font-semibold text-obsidian hover:bg-white"
            >
              Back to site
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <h2 id="auth-modal-title" className="font-display text-2xl font-bold text-alabaster">
                {mode === 'signup' ? 'Let’s build something iconic' : 'Welcome back'}
              </h2>
              <p className="mt-1 text-sm text-stone">
                {mode === 'signup'
                  ? initialPlan
                    ? `Selected scope: ${initialPlan}. Share a few details to get started.`
                    : 'Tell us where to reach you and we’ll set up a 20-minute intro.'
                  : 'Enter your work email to access active reviews and files.'}
              </p>
            </div>

            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Maya Lin"
                  className="w-full rounded-xl border border-line bg-obsidian px-4 py-3 text-sm text-alabaster placeholder:text-stone/50 focus:border-volt focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
              >
                Work Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="maya@company.com"
                className="w-full rounded-xl border border-line bg-obsidian px-4 py-3 text-sm text-alabaster placeholder:text-stone/50 focus:border-volt focus:outline-none"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-company"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
                >
                  Company / Brand
                </label>
                <input
                  id="auth-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-xl border border-line bg-obsidian px-4 py-3 text-sm text-alabaster placeholder:text-stone/50 focus:border-volt focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-volt px-5 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-volt-dim"
            >
              {mode === 'signup' ? 'Request intro call' : 'Send sign-in link'}
              <ArrowRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
