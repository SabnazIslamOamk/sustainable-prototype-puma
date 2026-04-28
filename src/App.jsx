
import SustainabilityOverview from './components/SustainabilityOverview';
import ESGMetrics from './components/ESGMetrics';
import AIInsights from './components/AIInsights';
import FutureGoals from './components/FutureGoals';
import SupplyChainImpact from './components/SupplyChainImpact';
import './App.css';


function App() {
  return (
    <div className="dashboard-container">
      <SustainabilityOverview />
      <ESGMetrics />
      <div className="dashboard-row">
        <div className="dashboard-col dashboard-col-left">
          <AIInsights />
        </div>
        <div className="dashboard-col dashboard-col-right">
          <FutureGoals />
        </div>
      </div>
      <SupplyChainImpact />
    </div>
  );
}

export default App;
