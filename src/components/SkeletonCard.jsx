import React from 'react';
import './SkeletonCard.css';

const SkeletonCard = ({ viewMode = 'grid' }) => {
  return (
    <div className={`skeleton-card ${viewMode}`}>
      <div className="skeleton-header">
        <div className="skeleton-logo skeleton-text"></div>
        <div className="skeleton-title-box">
          <div className="skeleton-title skeleton-text"></div>
          <div className="skeleton-company skeleton-text"></div>
        </div>
      </div>
      <div className="skeleton-body">
        <div className="skeleton-info skeleton-text"></div>
        <div className="skeleton-info skeleton-text"></div>
        <div className="skeleton-description skeleton-text"></div>
      </div>
      <div className="skeleton-footer">
        <div className="skeleton-badge skeleton-text"></div>
        <div className="skeleton-badge skeleton-text"></div>
        <div className="skeleton-btn skeleton-text"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
