import React from 'react';

const ID = 'dp-input-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-field{display:flex;flex-direction:column;gap:0.45rem;font-family:var(--font-sans)}
.dp-field__label{font-size:0.82rem;font-weight:600;color:var(--color-text);letter-spacing:0.01em}
.dp-field__req{color:var(--color-danger);margin-left:3px}
.dp-input-wrap{position:relative;display:flex;align-items:center}
.dp-input{width:100%;font-family:var(--font-sans);font-size:0.95rem;color:var(--color-text);
  background:var(--color-surface);border:1px solid var(--color-border-strong);border-radius:var(--radius-input);
  padding:0.72rem 0.9rem;line-height:1.4;-webkit-appearance:none;appearance:none;
  transition:border-color var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out);}
.dp-input::placeholder{color:var(--color-text-faint)}
.dp-input:hover{border-color:var(--char-400)}
.dp-input:focus{outline:none;border-color:var(--color-accent);box-shadow:var(--ring)}
.dp-input--icon{padding-left:2.6rem}
.dp-input__ic{position:absolute;left:0.9rem;width:1.1rem;height:1.1rem;color:var(--color-text-muted);pointer-events:none;display:flex}
.dp-input__ic svg{width:100%;height:100%}
.dp-input--sm{padding:0.5rem 0.75rem;font-size:0.85rem}
.dp-input--lg{padding:0.92rem 1.1rem;font-size:1.02rem}
.dp-field--error .dp-input{border-color:var(--color-danger)}
.dp-field--error .dp-input:focus{box-shadow:0 0 0 3px var(--color-danger-soft)}
.dp-field__hint{font-size:0.78rem;color:var(--color-text-muted)}
.dp-field__err{font-size:0.78rem;color:var(--color-danger);font-weight:500}
`;
  document.head.appendChild(s);
}

let _uid = 0;
export function Input({
  label, hint, error, leadingIcon, size = 'md', required = false, id, className = '', ...rest
}) {
  const fid = id || `dp-in-${++_uid}`;
  const inputCls = [
    'dp-input',
    size !== 'md' && `dp-input--${size}`,
    leadingIcon && 'dp-input--icon',
  ].filter(Boolean).join(' ');
  return (
    <div className={['dp-field', error && 'dp-field--error', className].filter(Boolean).join(' ')}>
      {label && (
        <label className="dp-field__label" htmlFor={fid}>
          {label}{required && <span className="dp-field__req">*</span>}
        </label>
      )}
      <div className="dp-input-wrap">
        {leadingIcon && <span className="dp-input__ic">{leadingIcon}</span>}
        <input id={fid} className={inputCls} required={required} aria-invalid={!!error} {...rest} />
      </div>
      {error ? <span className="dp-field__err">{error}</span>
        : hint ? <span className="dp-field__hint">{hint}</span> : null}
    </div>
  );
}
