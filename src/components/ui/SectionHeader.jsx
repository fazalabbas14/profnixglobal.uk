'use client';

export function SectionHeader({ eyebrow, title, subtitle, centered = false, light = false }) {
  return (
    <div className={`section-header ${centered ? 'centered' : ''}`}>
      {eyebrow && (
        <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</div>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
