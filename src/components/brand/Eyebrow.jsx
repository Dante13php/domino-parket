import React from 'react';

const ID = 'dp-eyebrow-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-eyebrow{display:inline-flex;align-items:center;gap:0.7rem;font-family:var(--font-sans);
  font-size:0.75rem;font-weight:600;letter-spacing:0.24em;text-transform:uppercase}
.dp-eyebrow--oak{color:var(--color-oak)}
.dp-eyebrow--accent{color:var(--color-accent-text)}
.dp-eyebrow--muted{color:var(--color-text-muted)}
.dp-eyebrow--inverse{color:var(--oak-300)}
.dp-eyebrow__rule{width:1.8rem;height:1px;background:currentColor;opacity:0.45;flex:none}
`;
  document.head.appendChild(s);
}

export function Eyebrow({ color = 'oak', rule = false, inverse = false, className = '', children, ...rest }) {
  const tone = inverse ? 'inverse' : color;
  return (
    <span className={['dp-eyebrow', `dp-eyebrow--${tone}`, className].filter(Boolean).join(' ')} {...rest}>
      {rule && <span className="dp-eyebrow__rule" aria-hidden="true" />}
      {children}
    </span>
  );
}
