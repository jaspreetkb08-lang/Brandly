import type { MouseEvent } from 'react';

export type PresetNavTarget =
  | { kind: 'route'; path: string }
  | { kind: 'section'; id: string };

export function sectionHash(id: string): string {
  return `#${id}`;
}

export function routeHash(path: string): string {
  const normalized = path.replace(/^\//, '').replace(/\/$/, '');
  return normalized ? `#/${normalized}` : '#/';
}

export function parsePresetHash(): PresetNavTarget | null {
  const hash = (typeof window !== 'undefined' ? window.location.hash : '').replace(/^#/, '');
  if (!hash) {
    return null;
  }
  if (hash.startsWith('/')) {
    return {
      kind: 'route',
      path: hash.replace(/^\//, '').replace(/\/$/, ''),
    };
  }
  return { kind: 'section', id: hash };
}

export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth'): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  const el = document.getElementById(id);
  if (!el) {
    return false;
  }
  el.scrollIntoView({ behavior, block: 'start' });
  return true;
}

export function navigateToSection(id: string, behavior: ScrollBehavior = 'smooth'): void {
  if (typeof window === 'undefined') {
    return;
  }
  const hash = sectionHash(id);
  if (scrollToSection(id, behavior)) {
    window.history.replaceState(null, '', hash);
    return;
  }
  window.location.hash = hash;
}

export function navigateToRoute(path: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.location.hash = routeHash(path);
}

export function presetNavHref(target: PresetNavTarget): string {
  return target.kind === 'route' ? routeHash(target.path) : sectionHash(target.id);
}

export function handlePresetNavClick(
  event: MouseEvent<HTMLAnchorElement>,
  target: PresetNavTarget,
): void {
  event.preventDefault();
  if (target.kind === 'route') {
    navigateToRoute(target.path);
    return;
  }
  navigateToSection(target.id);
}

export function applyPresetHashOnLoad(): void {
  if (typeof window === 'undefined') {
    return;
  }
  const parsed = parsePresetHash();
  if (parsed?.kind === 'section') {
    requestAnimationFrame(() => scrollToSection(parsed.id, 'auto'));
  }
}
