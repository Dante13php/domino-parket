import React from 'react';

const ID = 'dp-iconbtn-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-iconbtn{--_sz:2.75rem;--_ic:1.25rem;
  display:inline-flex;align-items:center;justify-content:center;flex:none;
  width:var(--_sz);height:var(--_sz);border-radius:var(--radius-button);
  border:1px solid transparent;cursor:pointer;color:inherit;background:transparent;
  -webkit-appearance:none;appearance:none;
  transition:background-color var(--dur-base) var(--ease-out),color var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out),transform var(--dur-fast) var(--ease-out),box-shadow var(--dur-base) var(--ease-out);}
.dp-iconbtn:active{transform:translateY(1px)}
.dp-iconbtn:focus-visible{outline:none;box-shadow:var(--ring)}
.dp-iconbtn--disabled{opacity:.42;cursor:not-allowed;pointer-events:none}
.dp-iconbtn--sm{--_sz:2.1rem;--_ic:1rem}
.dp-iconbtn--lg{--_sz:3.25rem;--_ic:1.45rem}
.dp-iconbtn--circle{border-radius:var(--radius-pill)}
.dp-iconbtn svg{width:var(--_ic);height:var(--_ic);display:block}
.dp-iconbtn--solid{background:var(--color-primary);color:var(--color-on-primary)}
.dp-iconbtn--solid:hover{background:var(--color-primary-hover)}
.dp-iconbtn--soft{background:var(--color-bg-secondary);color:var(--color-text)}
.dp-iconbtn--soft:hover{background:var(--sand)}
.dp-iconbtn--outline{border-color:var(--color-border-strong);color:var(--color-text)}
.dp-iconbtn--outline:hover{background:var(--color-primary);color:var(--color-on-primary);border-color:var(--color-primary)}
.dp-iconbtn--ghost{color:var(--color-text)}
.dp-iconbtn--ghost:hover{background:rgba(38,35,32,0.06)}
`;
  document.head.appendChild(s);
}

export function IconButton({
  variant = 'ghost',
  size = 'md',
  shape = 'square',
  label,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const cls = [
    'dp-iconbtn',
    `dp-iconbtn--${variant}`,
    size !== 'md' && `dp-iconbtn--${size}`,
    shape === 'circle' && 'dp-iconbtn--circle',
    disabled && 'dp-iconbtn--disabled',
    className,
  ].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} aria-label={label} title={label} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
