import React from 'react';
import './KPIs.css';

const KPIs = ({ data }) => {
  const getAirQualityStatus = (pm25) => {
    if (pm25 < 25) return { status: 'Bon', color: '#48bb78', level: 'low' };
    if (pm25 < 50) return { status: 'Modéré', color: '#ed8936', level: 'medium' };
    if (pm25 < 75) return { status: 'Élevé', color: '#f56565', level: 'high' };
    return { status: 'Critique', color: '#c53030', level: 'critical' };
  };

  const getSoundStatus = (level) => {
    if (level < 50) return { status: 'Faible', color: '#48bb78' };
    if (level < 65) return { status: 'Modéré', color: '#ed8936' };
    if (level < 80) return { status: 'Élevé', color: '#f56565' };
    return { status: 'Critique', color: '#c53030' };
  };

  const getTrafficStatus = (density) => {
    if (density < 40) return { status: 'Fluide', color: '#48bb78' };
    if (density < 60) return { status: 'Modéré', color: '#ed8936' };
    if (density < 80) return { status: 'Dense', color: '#f56565' };
    return { status: 'Saturé', color: '#c53030' };
  };

  const airQuality = getAirQualityStatus(data.airQuality.pm25);
  const soundStatus = getSoundStatus(data.soundLevel);
  const trafficStatus = getTrafficStatus(data.trafficDensity);

  return (
    <div className="kpis">
      <div className="kpi-card">
        <div className="kpi-header">
          <div className="kpi-icon">🌫️</div>
          <h4>Qualité de l'air</h4>
        </div>
        <div className="kpi-content">
          <div className="kpi-value">
            <span className="kpi-number">{data.airQuality.pm25.toFixed(1)}</span>
            <span className="kpi-unit">μg/m³</span>
          </div>
          <div className="kpi-label">PM2.5</div>
          <div className="kpi-status" style={{ color: airQuality.color }}>
            {airQuality.status}
          </div>
          <div className="kpi-detail">
            NO₂: {data.airQuality.no2.toFixed(1)} μg/m³
          </div>
        </div>
      </div>

      <div className="kpi-card">
        <div className="kpi-header">
          <div className="kpi-icon">🔊</div>
          <h4>Niveau sonore</h4>
        </div>
        <div className="kpi-content">
          <div className="kpi-value">
            <span className="kpi-number">{data.soundLevel.toFixed(0)}</span>
            <span className="kpi-unit">dB</span>
          </div>
          <div className="kpi-status" style={{ color: soundStatus.color }}>
            {soundStatus.status}
          </div>
          <div className="kpi-progress">
            <div 
              className="kpi-progress-bar" 
              style={{ 
                width: `${Math.min(100, (data.soundLevel / 100) * 100)}%`,
                backgroundColor: soundStatus.color
              }}
            />
          </div>
        </div>
      </div>

      <div className="kpi-card">
        <div className="kpi-header">
          <div className="kpi-icon">🚗</div>
          <h4>Densité trafic</h4>
        </div>
        <div className="kpi-content">
          <div className="kpi-value">
            <span className="kpi-number">{data.trafficDensity.toFixed(0)}</span>
            <span className="kpi-unit">%</span>
          </div>
          <div className="kpi-status" style={{ color: trafficStatus.color }}>
            {trafficStatus.status}
          </div>
          <div className="kpi-progress">
            <div 
              className="kpi-progress-bar" 
              style={{ 
                width: `${data.trafficDensity}%`,
                backgroundColor: trafficStatus.color
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPIs;

