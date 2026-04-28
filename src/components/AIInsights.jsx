import React from 'react';
import './AIInsights.css';

const insights = [
  'AI analysis indicates a steady reduction in carbon emissions due to improved energy efficiency initiatives.',
  'Data suggests that water usage optimization strategies have contributed to more sustainable manufacturing processes.',
  'ESG metrics highlight progress in sustainable material adoption, though further improvement is required in supply chain transparency.',
  'Predictive insights show potential for increased circularity through recycling and reuse programs by 2030.'
];

export default function AIInsights() {
  return (
    <div className="ai-insights">
      <h3>AI-Powered ESG Insights <span className="ai-badge">(Based on Sustainability Data Analysis)</span></h3>
      <ul>
        {insights.map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>
    </div>
  );
}
