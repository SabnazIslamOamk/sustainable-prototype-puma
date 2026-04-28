import React from 'react';
import './SupplyChainImpact.css';

const impacts = [
  { label: 'Certified Factories', value: 156, icon: '🏭' },
  { label: 'Sustainable Products', value: '8.2M', icon: '👕' },
  { label: 'Workers Empowered', value: '45K', icon: '🧑‍🏭' },
];

export default function SupplyChainImpact() {
  return (
    <div className="supply-chain-impact">
      <h3>Supply Chain Impact</h3>
      <div className="impact-cards">
        {impacts.map((i) => (
          <div className="impact-card" key={i.label}>
            <div className="impact-icon">{i.icon}</div>
            <div className="impact-value">{i.value}</div>
            <div className="impact-label">{i.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
