import React from 'react';

const ID = 'dp-sectionheading-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-sh{display:flex;flex-direction:column;gap:0.95rem}
.dp-sh--center{align-items:center;text-align:center}
.dp-sh__eyebrow{display:inline-flex;align-items:center;gap:0.7rem;font-family:var(--font-sans);
  font-size:0.75rem;font-weight:600;letter-spacing:0.24em;text-transform:uppercase;color:var(--color-oak)}
.dp-sh__rule{width:1.8rem;height:1px;background:currentColor;opacity:.45;flex:none}
.dp-sh__title{font-family:var(--font-serif);font-weight:500;letter-spacing:-0.02em;line-height:1.04;
  color:var(--color-heading);margin:0;text-wrap:balance}
.dp-sh__title--md{font-size:var(--display-xs)}
.dp-sh__title--lg{font-size:var(--display-sm)}
.dp-sh__title--xl{font-size:var(--display-md)}
.dp-sh__title em,.dp-sh__title i{font-style:italic;color:var(--color-oak)}
.dp-sh__desc{font-family:var(--font-sans);font-size:1.06rem;line-height:1.62;color:var(--color-text-secondary);max-width:56ch;margin:0}
.dp-sh--center .dp-sh__desc{margin-inline:auto}
.dp-sh--inverse .dp-sh__title{color:var(--paper)}
.dp-sh--inverse .dp-sh__desc{color:var(--char-300)}
.dp-sh--inverse .dp-sh__eyebrow{color:var(--oak-300)}
`;
  document.head.appendChild(s);
}

export function SectionHeading({
  eyebrow, title, description, align = 'start', size = 'lg', inverse = false,
  rule = false, level = 2, className = '', children, ...rest
}) {
  const Tag = `h${level}`;
  return (
    <div className={['dp-sh', align === 'center' && 'dp-sh--center', inverse && 'dp-sh--inverse', className].filter(Boolean).join(' ')} {...rest}>
      {eyebrow && (
        <span className="dp-sh__eyebrow">
          {rule && <span className="dp-sh__rule" aria-hidden="true" />}
          {eyebrow}
        </span>
      )}
      {title && <Tag className={`dp-sh__title dp-sh__title--${size}`}>{title}</Tag>}
      {description && <p className="dp-sh__desc">{description}</p>}
      {children}
    </div>
  );
}
