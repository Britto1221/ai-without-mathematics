import React from 'react';
export function LoadingSpinner({ label = 'Loading' }) {
  return <span className="loading-spinner" role="status" aria-label={label} />;
}

export function SkeletonCards({ count = 3 }) {
  return (
    <div className="purchase-grid" aria-label="Loading purchase platforms">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton-card" key={index} />
      ))}
    </div>
  );
}
