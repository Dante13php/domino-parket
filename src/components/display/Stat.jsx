import React from 'react';

const ID = 'dp-stat-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-stat{display:flex;flex-direction:column;gap:0.4rem}
.dp-stat--center{align-items:center;text-align:center}
.dp-stat__value{font-family:var(--font-serif);font-weight:500;line-height:1;letter-spacing:-0.02em;
  color:var(--color-heading);font-size:clamp(2.3rem,4vw,3.4rem);display:flex;align-items:baseline}
.dp-stat__pre{font-size:0.62em;margin-right:0.06em}
.dp-stat__suf{font-size:0.62em;margin-left:0.06em;color:var(--color-oak)}
.dp-stat__label{font-family:var(--font-sans);font-size:0.86rem;color:var(--color-text-muted);letter-spacing:0.02em;line-height:1.4}
.dp-stat--inverse .dp-stat__value{color:var(--paper)}
.dp-stat--inverse .dp-stat__label{color:var(--char-300)}
`;
  document.head.appendChild(s);
}

export function Stat({ value, label, prefix, suffix, align = 'start', inverse = false, className = '', ...rest }) {
  return (
    <div className={['dp-stat', align === 'center' && 'dp-stat--center', inverse && 'dp-stat--inverse', className].filter(Boolean).join(' ')} {...rest}>
      <span className="dp-stat__value">
        {prefix && <span className="dp-stat__pre">{prefix}</span>}
        {value}
        {suffix && <span className="dp-stat__suf">{suffix}</span>}
      </span>
      <span className="dp-stat__label">{label}</span>
    </div>
  );
}
