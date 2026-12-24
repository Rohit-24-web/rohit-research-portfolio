import React from 'react';
import { computeResearchMetrics } from '../utils/metrics';

export const MetricsStrip: React.FC = () => {
  const metrics = computeResearchMetrics();

  return (
    <section className="metrics-strip" aria-label="Research summary metrics">
      <div className="container">
        <div className="metrics-grid">
          {metrics.map((metric) => (
            <div key={metric.id} className="metric-cell">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-sublabel">{metric.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
