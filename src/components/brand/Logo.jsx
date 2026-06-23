import React from 'react';

const ID = 'dp-logo-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-logo{display:inline-flex;align-items:center;gap:0.6rem;font-family:var(--font-serif);
  color:var(--color-heading);text-decoration:none;line-height:1}
.dp-logo__mark{flex:none;color:var(--char-900);display:flex}
.dp-logo__mark svg{width:100%;height:100%;display:block}
.dp-logo__name{font-weight:500;letter-spacing:0.01em}
.dp-logo__sub{font-family:var(--font-sans);font-weight:600;text-transform:uppercase;color:var(--color-text-muted)}
.dp-logo--inverse,.dp-logo--inverse .dp-logo__name{color:var(--paper)}
.dp-logo--inverse .dp-logo__mark{color:var(--paper)}
.dp-logo--inverse .dp-logo__sub{color:var(--char-300)}
`;
  document.head.appendChild(s);
}

const SIZES = {
  sm: { mark: 26, name: '1.15rem', sub: '0.62rem', gapSub: '0.4rem' },
  md: { mark: 34, name: '1.5rem',  sub: '0.74rem', gapSub: '0.5rem' },
  lg: { mark: 46, name: '2.05rem', sub: '0.85rem', gapSub: '0.6rem' },
};

const Mark = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 46 L32 30 L50 46" /><path d="M14 37 L32 21 L50 37" /><path d="M14 28 L32 12 L50 28" />
  </svg>
);

export function Logo({ variant = 'lockup', size = 'md', inverse = false, href, className = '', ...rest }) {
  const sz = SIZES[size] || SIZES.md;
  const cls = ['dp-logo', inverse && 'dp-logo--inverse', className].filter(Boolean).join(' ');
  const content = (
    <>
      {variant !== 'wordmark' && (
        <span className="dp-logo__mark" style={{ width: sz.mark, height: sz.mark }}><Mark /></span>
      )}
      {variant !== 'mark' && (
        <span className="dp-logo__word" style={{ display: 'inline-flex', alignItems: 'center', gap: sz.gapSub }}>
          <span className="dp-logo__name" style={{ fontSize: sz.name }}>Domino</span>
          <span className="dp-logo__sub" style={{ fontSize: sz.sub, letterSpacing: '0.34em' }}>Parket</span>
        </span>
      )}
    </>
  );
  if (href) return <a href={href} className={cls} aria-label="Domino Parket" {...rest}>{content}</a>;
  return <span className={cls} aria-label="Domino Parket" {...rest}>{content}</span>;
}
