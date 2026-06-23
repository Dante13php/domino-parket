import React from 'react';

const ID = 'dp-tag-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-tag{display:inline-flex;align-items:center;gap:0.45rem;font-family:var(--font-sans);
  font-size:0.84rem;font-weight:500;line-height:1;padding:0.5rem 0.9rem;border-radius:var(--radius-pill);
  border:1px solid var(--color-border-strong);background:var(--color-surface);color:var(--color-text);
  cursor:pointer;transition:border-color var(--dur-fast) var(--ease-out),background var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)}
.dp-tag:hover{border-color:var(--char-500)}
.dp-tag:focus-visible{outline:none;box-shadow:var(--ring)}
.dp-tag--selected{background:var(--color-primary);color:var(--color-on-primary);border-color:var(--color-primary)}
.dp-tag--static{cursor:default}
.dp-tag--static:hover{border-color:var(--color-border-strong)}
.dp-tag__x{display:inline-flex;width:0.9em;height:0.9em;margin-right:-0.15rem;opacity:.6;transition:opacity var(--dur-fast)}
.dp-tag__x:hover{opacity:1}
.dp-tag__x svg{width:100%;height:100%}
`;
  document.head.appendChild(s);
}

export function Tag({ selected = false, removable = false, onRemove, isStatic = false, className = '', children, ...rest }) {
  const Comp = isStatic ? 'span' : 'button';
  return (
    <Comp
      type={isStatic ? undefined : 'button'}
      className={['dp-tag', selected && 'dp-tag--selected', isStatic && 'dp-tag--static', className].filter(Boolean).join(' ')}
      aria-pressed={isStatic ? undefined : selected}
      {...rest}
    >
      {children}
      {removable && (
        <span className="dp-tag__x" role="button" aria-label="Премахни"
          onClick={(e) => { e.stopPropagation(); onRemove && onRemove(e); }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </span>
      )}
    </Comp>
  );
}
