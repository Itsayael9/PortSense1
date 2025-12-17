import React, { useState, useEffect } from 'react';
import KPIs from '../KPIs/KPIs';
import Charts from '../Charts/Charts';
import Alerts from '../Alerts/Alerts';
import Map from '../Map/Map';
import './Dashboard.css';

const Dashboard = () => {
  const [data, setData] = useState({
    airQuality: {
      pm25: 35,
      no2: 45
    },
    soundLevel: 65,
    trafficDensity: 72
  });

  // Simulation de données en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        airQuality: {
          pm25: Math.max(10, prev.airQuality.pm25 + (Math.random() - 0.5) * 5),
          no2: Math.max(15, prev.airQuality.no2 + (Math.random() - 0.5) * 5)
        },
        soundLevel: Math.max(40, prev.soundLevel + (Math.random() - 0.5) * 3),
        trafficDensity: Math.max(30, prev.trafficDensity + (Math.random() - 0.5) * 4)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard PortSense</h2>
        <p className="dashboard-subtitle">Surveillance en temps réel</p>
      </div>

      <KPIs data={data} />

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <h3>Graphiques temps réel</h3>
          <Charts data={data} />
        </div>

        <div className="dashboard-section">
          <h3>Alertes</h3>
          <Alerts data={data} />
        </div>
      </div>

      <div className="dashboard-section full-width">
        <h3>Carte interactive du port</h3>
        <Map data={data} />
      </div>
    </div>
  );
};

export default Dashboard;

