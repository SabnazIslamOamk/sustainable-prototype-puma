import React from 'react';
import './SustainabilityOverview.css';

const metrics = [
  {
    title: 'Climate Action',
    value: '42%',
    description: 'Reducing carbon footprint across our supply chain and operations',
    icon: '🌱',
  },
  {
    title: 'Human Rights',
    value: '94%',
    description: 'Ensuring fair labor practices and worker safety globally',
    icon: '🧑‍🤝‍🧑',
  },
  {
    title: 'Circularity',
    value: '68%',
    description: 'Promoting recycling and sustainable material sourcing',
    icon: '♻️',
  },
];

export default function SustainabilityOverview() {
  return (
    <div className="overview-section">
      <h2>Sustainability Overview</h2>
      <div className="overview-cards">
        {metrics.map((m) => (
          <div className="overview-card" key={m.title}>
            <div className="overview-icon">{m.icon}</div>
            <div className="overview-value">{m.value}</div>
            <div className="overview-title">{m.title}</div>
            <div className="overview-desc">{m.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
