import React from 'react';

export function Container({ wide, narrow, children, className = '', style }) {
  const max = narrow ? 'var(--container-text)' : wide ? 'var(--container-wide)' : 'var(--container-max)';
  return (
    <div className={className} style={{ maxWidth: max, margin: '0 auto', paddingInline: 'var(--container-pad)', ...style }}>
      {children}
    </div>
  );
}
