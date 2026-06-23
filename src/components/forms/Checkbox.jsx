import React from 'react';

const ID = 'dp-checkbox-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-check{display:inline-flex;align-items:flex-start;gap:0.65rem;font-family:var(--font-sans);cursor:pointer;
  color:var(--color-text);user-select:none}
.dp-check--disabled{opacity:.45;cursor:not-allowed}
.dp-check input{position:absolute;opacity:0;width:0;height:0}
.dp-check__box{flex:none;width:1.25rem;height:1.25rem;margin-top:0.06rem;border-radius:var(--radius-xs);
  border:1.5px solid var(--color-border-strong);background:var(--color-surface);display:flex;align-items:center;justify-content:center;
  color:#fff;transition:background var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out);}
.dp-check__box svg{width:0.8rem;height:0.8rem;opacity:0;transform:scale(0.6);transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)}
.dp-check input:checked + .dp-check__box{background:var(--color-accent);border-color:var(--color-accent)}
.dp-check input:checked + .dp-check__box svg{opacity:1;transform:scale(1)}
.dp-check input:focus-visible + .dp-check__box{box-shadow:var(--ring)}
.dp-check__txt{display:flex;flex-direction:column;gap:0.1rem;font-size:0.92rem;line-height:1.45}
.dp-check__desc{font-size:0.8rem;color:var(--color-text-muted)}
`;
  document.head.appendChild(s);
}

export function Checkbox({ label, description, checked, disabled = false, className = '', ...rest }) {
  return (
    <label className={['dp-check', disabled && 'dp-check--disabled', className].filter(Boolean).join(' ')}>
      <input type="checkbox" checked={checked} disabled={disabled} {...rest} />
      <span className="dp-check__box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
      </span>
      {(label || description) && (
        <span className="dp-check__txt">
          {label && <span>{label}</span>}
          {description && <span className="dp-check__desc">{description}</span>}
        </span>
      )}
    </label>
  );
}
