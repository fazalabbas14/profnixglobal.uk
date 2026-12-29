'use client';

import { statusSlug } from '../../utils/format.js';

export function StatusBadge({ status, title }) {
  const safe = status || 'Unavailable';
  return (
    <span
      className={`status-badge status-${statusSlug(safe)}`}
      title={title || `Data status: ${safe}`}
    >
      <span className="status-dot" aria-hidden="true" />
      {safe}
    </span>
  );
}
