import React from 'react';

export function MediaFill({ finish = 'oak-natural', pattern, className = '', children, style }) {
  const base = { overflow: 'hidden', background: `var(--wood-${finish})` };
  return (
    <div className={['dp-media', className].filter(Boolean).join(' ')} style={{ ...base, ...style }}>
      {pattern && <div className={'dp-' + pattern} style={{ position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.55 }} />}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(255,255,255,0.10), rgba(40,26,12,0.18))' }} />
      {children}
    </div>
  );
}
