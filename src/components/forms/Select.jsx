import React from 'react';

const ID = 'dp-select-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-select-wrap{position:relative;display:flex;align-items:center}
.dp-select{width:100%;font-family:var(--font-sans);font-size:0.95rem;color:var(--color-text);
  background:var(--color-surface);border:1px solid var(--color-border-strong);border-radius:var(--radius-input);
  padding:0.72rem 2.4rem 0.72rem 0.9rem;line-height:1.4;cursor:pointer;
  -webkit-appearance:none;appearance:none;
  transition:border-color var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out);}
.dp-select:hover{border-color:var(--char-400)}
.dp-select:focus{outline:none;border-color:var(--color-accent);box-shadow:var(--ring)}
.dp-select--placeholder{color:var(--color-text-faint)}
.dp-select__chev{position:absolute;right:0.85rem;width:1.05rem;height:1.05rem;color:var(--color-text-muted);pointer-events:none;display:flex}
.dp-select__chev svg{width:100%;height:100%}
.dp-select--sm{padding:0.5rem 2.2rem 0.5rem 0.75rem;font-size:0.85rem}
.dp-field--error .dp-select{border-color:var(--color-danger)}
`;
  document.head.appendChild(s);
}

let _uid = 0;
export function Select({
  label, hint, error, options = [], placeholder, value, size = 'md',
  required = false, id, className = '', children, ...rest
}) {
  const fid = id || `dp-sel-${++_uid}`;
  const isEmpty = value === undefined || value === '' || value === null;
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  return (
    <div className={['dp-field', error && 'dp-field--error', className].filter(Boolean).join(' ')}>
      {label && (
        <label className="dp-field__label" htmlFor={fid}>
          {label}{required && <span className="dp-field__req">*</span>}
        </label>
      )}
      <div className="dp-select-wrap">
        <select
          id={fid}
          className={['dp-select', size !== 'md' && `dp-select--${size}`, placeholder && isEmpty && 'dp-select--placeholder'].filter(Boolean).join(' ')}
          value={value}
          required={required}
          aria-invalid={!!error}
          {...rest}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          {children}
        </select>
        <span className="dp-select__chev" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </span>
      </div>
      {error ? <span className="dp-field__err">{error}</span>
        : hint ? <span className="dp-field__hint">{hint}</span> : null}
    </div>
  );
}
