import React from 'react';
import './ESGMetrics.css';

const metrics = [
  {
    label: 'Carbon Emissions',
    value: '245K',
    unit: 'tonnes CO₂e',
    trend: '↓ 18%',
    trendClass: 'trend-down',
    target: '180K by 2026',
  },
  {
    label: 'Water Usage',
    value: '3.2M',
    unit: 'cubic meters',
    trend: '↓ 12%',
    trendClass: 'trend-down',
    target: '2.5M by 2027',
  },
  {
    label: 'Sustainable Materials',
    value: '62%',
    unit: 'of total materials',
    trend: '↑ 15%',
    trendClass: 'trend-up',
    target: '100% by 2030',
  },
  {
    label: 'Workforce Diversity',
    value: '48%',
    unit: 'diverse representation',
    trend: '↑ 8%',
    trendClass: 'trend-up-red',
    target: '50% by 2025',
  },
];

export default function ESGMetrics() {
  return (
    <div className="esg-section">
      <h2>ESG Metrics</h2>
      <div className="esg-cards">
        {metrics.map((m) => (
          <div className="esg-card" key={m.label}>
            <div className={`esg-trend ${m.trendClass}`}>{m.trend}</div>
            <div className="esg-value">{m.value}</div>
            <div className="esg-unit">{m.unit}</div>
            <div className="esg-label">{m.label}</div>
            <div className="esg-target">Target: <b>{m.target}</b></div>
          </div>
        ))}
      </div>
    </div>
  );
}
