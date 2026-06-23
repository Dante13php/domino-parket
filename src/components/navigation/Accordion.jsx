import React from 'react';

const ID = 'dp-accordion-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-accordion{border-top:1px solid var(--color-border)}
.dp-acc-item{border-bottom:1px solid var(--color-border)}
.dp-acc-trigger{width:100%;display:flex;align-items:center;justify-content:space-between;gap:1rem;
  background:none;border:none;cursor:pointer;text-align:left;font-family:var(--font-sans);
  font-size:1.04rem;font-weight:600;color:var(--color-heading);padding:1.25rem 0;letter-spacing:0.005em;
  transition:color var(--dur-fast) var(--ease-out)}
.dp-acc-trigger:hover{color:var(--color-accent-text)}
.dp-acc-trigger:focus-visible{outline:none;box-shadow:var(--ring);border-radius:var(--radius-xs)}
.dp-acc-chev{flex:none;width:1.2rem;height:1.2rem;color:var(--color-text-muted);transition:transform var(--dur-base) var(--ease-out)}
.dp-acc-chev svg{width:100%;height:100%}
.dp-acc-item--open .dp-acc-chev{transform:rotate(180deg);color:var(--color-accent-text)}
.dp-acc-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur-base) var(--ease-out)}
.dp-acc-item--open .dp-acc-panel{grid-template-rows:1fr}
.dp-acc-panel>div{overflow:hidden}
.dp-acc-content{padding:0 0 1.4rem;color:var(--color-text-secondary);font-size:0.97rem;line-height:1.66;max-width:64ch}
`;
  document.head.appendChild(s);
}

export function Accordion({ items = [], allowMultiple = false, defaultOpen = [], className = '', ...rest }) {
  const [open, setOpen] = React.useState(() => new Set(defaultOpen));
  const toggle = (i) => setOpen((prev) => {
    const next = new Set(allowMultiple ? prev : []);
    if (prev.has(i)) next.delete(i); else next.add(i);
    return next;
  });
  return (
    <div className={['dp-accordion', className].filter(Boolean).join(' ')} {...rest}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={i} className={['dp-acc-item', isOpen && 'dp-acc-item--open'].filter(Boolean).join(' ')}>
            <button type="button" className="dp-acc-trigger" aria-expanded={isOpen} onClick={() => toggle(i)}>
              <span>{item.title}</span>
              <span className="dp-acc-chev" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </span>
            </button>
            <div className="dp-acc-panel"><div><div className="dp-acc-content">{item.content}</div></div></div>
          </div>
        );
      })}
    </div>
  );
}
