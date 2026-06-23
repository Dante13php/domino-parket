import React from 'react';

const ID = 'dp-badge-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-badge{display:inline-flex;align-items:center;gap:0.3rem;font-family:var(--font-sans);
  font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;line-height:1;
  padding:0.36rem 0.62rem;border-radius:var(--radius-xs);white-space:nowrap;border:1px solid transparent}
.dp-badge svg{width:0.85em;height:0.85em}
.dp-badge--neutral{background:var(--char-100);color:var(--char-700)}
.dp-badge--accent{background:var(--color-accent-soft);color:var(--color-accent-text)}
.dp-badge--oak{background:var(--oak-50);color:var(--oak-700)}
.dp-badge--solid{background:var(--color-primary);color:var(--color-on-primary)}
.dp-badge--soft{background:var(--oak-50);color:var(--oak-700)}
.dp-badge--success{background:var(--color-success-soft);color:var(--forest-700)}
.dp-badge--warning{background:var(--color-warning-soft);color:#7a5717}
.dp-badge--danger{background:var(--color-danger-soft);color:#7d3a26}
.dp-badge--outline{background:transparent;color:var(--color-text);border-color:var(--color-border-strong)}
`;
  document.head.appendChild(s);
}

export function Badge({ variant = 'neutral', icon, className = '', children, ...rest }) {
  return (
    <span className={['dp-badge', `dp-badge--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      {icon}{children}
    </span>
  );
}
