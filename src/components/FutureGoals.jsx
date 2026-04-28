import React from 'react';
import './FutureGoals.css';

const goals = [
  {
    title: 'Net Zero Emissions',
    desc: 'Achieve carbon neutrality across entire value chain',
    year: 2040,
    progress: 45,
  },
  {
    title: '100% Sustainable Materials',
    desc: 'Use only recycled or sustainably sourced materials',
    year: 2030,
    progress: 62,
  },
  {
    title: 'Fair Worker Conditions',
    desc: 'Ensure living wages and safe conditions for all workers',
    year: 2025,
    progress: 88,
  },
];

export default function FutureGoals() {
  return (
    <div className="future-goals">
      <h3>Future Goals & Commitments</h3>
      <div className="goals-list">
        {goals.map((g) => (
          <div className="goal-card" key={g.title}>
            <div className="goal-title">{g.title} <span className="goal-year">{g.year}</span></div>
            <div className="goal-desc">{g.desc}</div>
            <div className="goal-progress-bar">
              <div className="goal-progress" style={{width: `${g.progress}%`}}></div>
            </div>
            <div className="goal-progress-label">Progress <b>{g.progress}%</b></div>
          </div>
        ))}
      </div>
    </div>
  );
}
