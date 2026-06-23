import React from 'react';

const ID = 'dp-textarea-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-textarea{width:100%;font-family:var(--font-sans);font-size:0.95rem;color:var(--color-text);
  background:var(--color-surface);border:1px solid var(--color-border-strong);border-radius:var(--radius-input);
  padding:0.72rem 0.9rem;line-height:1.55;resize:vertical;min-height:6.5rem;
  transition:border-color var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out);}
.dp-textarea::placeholder{color:var(--color-text-faint)}
.dp-textarea:hover{border-color:var(--char-400)}
.dp-textarea:focus{outline:none;border-color:var(--color-accent);box-shadow:var(--ring)}
.dp-field--error .dp-textarea{border-color:var(--color-danger)}
`;
  document.head.appendChild(s);
}

let _uid = 0;
export function Textarea({ label, hint, error, required = false, id, rows = 4, className = '', ...rest }) {
  const fid = id || `dp-ta-${++_uid}`;
  return (
    <div className={['dp-field', error && 'dp-field--error', className].filter(Boolean).join(' ')}>
      {label && (
        <label className="dp-field__label" htmlFor={fid}>
          {label}{required && <span className="dp-field__req">*</span>}
        </label>
      )}
      <textarea id={fid} className="dp-textarea" rows={rows} required={required} aria-invalid={!!error} {...rest} />
      {error ? <span className="dp-field__err">{error}</span>
        : hint ? <span className="dp-field__hint">{hint}</span> : null}
    </div>
  );
}
