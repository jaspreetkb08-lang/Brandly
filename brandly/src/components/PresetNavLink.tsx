import type { AnchorHTMLAttributes, ReactNode } from 'react';
import {
  handlePresetNavClick,
  presetNavHref,
  type PresetNavTarget,
} from '../preset-site-routing';

export type PresetNavLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target'> & {
  target: PresetNavTarget;
  children: ReactNode;
};

export function PresetNavLink({
  target,
  children,
  className,
  onClick,
  ...rest
}: PresetNavLinkProps) {
  return (
    <a
      href={presetNavHref(target)}
      className={className}
      onClick={(event) => {
        handlePresetNavClick(event, target);
        onClick?.(event);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
