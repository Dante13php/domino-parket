import React from 'react';

const ID = 'dp-rating-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-rating{display:inline-flex;align-items:center;gap:0.5rem}
.dp-rating__wrap{position:relative;display:inline-flex;line-height:0}
.dp-rating__empty{display:inline-flex;color:var(--char-300)}
.dp-rating__fill{position:absolute;top:0;left:0;display:inline-flex;overflow:hidden;color:var(--oak-400);white-space:nowrap}
.dp-rating svg{flex:none}
.dp-rating--sm svg{width:0.85rem;height:0.85rem}
.dp-rating--md svg{width:1.05rem;height:1.05rem}
.dp-rating--lg svg{width:1.35rem;height:1.35rem}
.dp-rating__count{font-family:var(--font-sans);font-size:0.82rem;color:var(--color-text-muted)}
.dp-rating__val{font-family:var(--font-sans);font-size:0.85rem;font-weight:600;color:var(--color-text)}
`;
  document.head.appendChild(s);
}

const STAR = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.6l2.7 5.46 6.02.88-4.36 4.25 1.03 6L12 16.9 6.6 19.2l1.03-6L3.27 8.94l6.03-.88z"/>
  </svg>
);

export function Rating({ value = 0, max = 5, size = 'md', count, showValue = false, className = '', ...rest }) {
  const pct = Math.max(0, Math.min(1, value / max)) * 100;
  const stars = Array.from({ length: max });
  return (
    <span className={['dp-rating', `dp-rating--${size}`, className].filter(Boolean).join(' ')}
      role="img" aria-label={`${value} от ${max} звезди`} {...rest}>
      {showValue && <span className="dp-rating__val">{value.toFixed(1)}</span>}
      <span className="dp-rating__wrap" aria-hidden="true">
        <span className="dp-rating__empty">{stars.map((_, i) => <React.Fragment key={i}>{STAR}</React.Fragment>)}</span>
        <span className="dp-rating__fill" style={{ width: pct + '%' }}>{stars.map((_, i) => <React.Fragment key={i}>{STAR}</React.Fragment>)}</span>
      </span>
      {count != null && <span className="dp-rating__count">({count})</span>}
    </span>
  );
}
