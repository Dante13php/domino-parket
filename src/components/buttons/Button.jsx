import React from 'react';

const ID = 'dp-button-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-btn{--_py:0.78rem;--_px:1.6rem;--_fs:0.95rem;
  display:inline-flex;align-items:center;justify-content:center;gap:0.55rem;
  font-family:var(--font-sans);font-weight:600;font-size:var(--_fs);letter-spacing:0.01em;line-height:1;
  padding:var(--_py) var(--_px);border-radius:var(--radius-button);border:1px solid transparent;
  cursor:pointer;text-decoration:none;white-space:nowrap;-webkit-appearance:none;appearance:none;
  transition:background-color var(--dur-base) var(--ease-out),color var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out),transform var(--dur-fast) var(--ease-out),box-shadow var(--dur-base) var(--ease-out);}
.dp-btn:active{transform:translateY(1px)}
.dp-btn:focus-visible{outline:none;box-shadow:var(--ring)}
.dp-btn--disabled{opacity:.42;cursor:not-allowed;pointer-events:none}
.dp-btn--sm{--_py:0.55rem;--_px:1.1rem;--_fs:0.82rem}
.dp-btn--lg{--_py:1.02rem;--_px:2.1rem;--_fs:1.05rem}
.dp-btn--full{width:100%}
.dp-btn--primary{background:var(--color-primary);color:var(--color-on-primary)}
.dp-btn--primary:hover{background:var(--color-primary-hover)}
.dp-btn--accent{background:var(--color-accent);color:#fff}
.dp-btn--accent:hover{background:var(--color-accent-hover)}
.dp-btn--secondary{background:var(--color-bg-secondary);color:var(--color-text);border-color:var(--color-border)}
.dp-btn--secondary:hover{background:var(--sand)}
.dp-btn--outline{background:transparent;color:var(--color-text);border-color:var(--color-border-strong)}
.dp-btn--outline:hover{background:var(--color-primary);color:var(--color-on-primary);border-color:var(--color-primary)}
.dp-btn--ghost{background:transparent;color:var(--color-text)}
.dp-btn--ghost:hover{background:rgba(38,35,32,0.06)}
.dp-btn__ic{display:inline-flex;align-items:center;width:1.15em;height:1.15em;flex:none;
  transition:transform var(--dur-base) var(--ease-out)}
.dp-btn__ic svg{width:100%;height:100%}
.dp-btn:hover .dp-btn__ic--r{transform:translateX(4px)}
`;
  document.head.appendChild(s);
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  href,
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const cls = [
    'dp-btn',
    `dp-btn--${variant}`,
    size !== 'md' && `dp-btn--${size}`,
    fullWidth && 'dp-btn--full',
    disabled && 'dp-btn--disabled',
    className,
  ].filter(Boolean).join(' ');

  const inner = (
    <>
      {icon && <span className="dp-btn__ic dp-btn__ic--l">{icon}</span>}
      {children && <span className="dp-btn__label">{children}</span>}
      {iconRight && <span className="dp-btn__ic dp-btn__ic--r">{iconRight}</span>}
    </>
  );

  if (href && !disabled) {
    return <a href={href} className={cls} {...rest}>{inner}</a>;
  }
  return (
    <button type={type} className={cls} disabled={disabled} aria-disabled={disabled} {...rest}>
      {inner}
    </button>
  );
}
