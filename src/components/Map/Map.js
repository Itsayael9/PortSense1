import React, { useState } from 'react';
import './Map.css';

const Map = ({ data }) => {
  const [selectedZone, setSelectedZone] = useState(null);
  const [filters, setFilters] = useState({
    impactType: 'all',
    time: 'now',
    weather: 'all'
  });

  const zones = [
    {
      id: 1,
      name: 'Zone A - Terminal Nord',
      risk: 'low',
      position: { top: '10%', left: '20%' },
      pm25: 22,
      no2: 28,
      sound: 52,
      traffic: 35
    },
    {
      id: 2,
      name: 'Zone B - Quai Principal',
      risk: 'medium',
      position: { top: '30%', left: '50%' },
      pm25: 38,
      no2: 42,
      sound: 62,
      traffic: 58
    },
    {
      id: 3,
      name: 'Zone C - Zone de chargement',
      risk: 'high',
      position: { top: '60%', left: '30%' },
      pm25: 52,
      no2: 48,
      sound: 68,
      traffic: 72
    },
    {
      id: 4,
      name: 'Zone D - Terminal Sud',
      risk: 'critical',
      position: { top: '75%', left: '70%' },
      pm25: 68,
      no2: 55,
      sound: 75,
      traffic: 85
    }
  ];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return '#48bb78';
      case 'medium': return '#ed8936';
      case 'high': return '#f56565';
      case 'critical': return '#c53030';
      default: return '#718096';
    }
  };

  const handleZoneClick = (zone) => {
    setSelectedZone(zone);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  return (
    <div className="map-container">
      <div className="map-filters">
        <div className="filter-group">
          <label>Type d'impact:</label>
          <select 
            value={filters.impactType} 
            onChange={(e) => handleFilterChange('impactType', e.target.value)}
          >
            <option value="all">Tous</option>
            <option value="air">Qualité de l'air</option>
            <option value="sound">Niveau sonore</option>
            <option value="traffic">Trafic</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Heure:</label>
          <select 
            value={filters.time} 
            onChange={(e) => handleFilterChange('time', e.target.value)}
          >
            <option value="now">Maintenant</option>
            <option value="morning">Matin (6h-12h)</option>
            <option value="afternoon">Après-midi (12h-18h)</option>
            <option value="evening">Soir (18h-24h)</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Météo:</label>
          <select 
            value={filters.weather} 
            onChange={(e) => handleFilterChange('weather', e.target.value)}
          >
            <option value="all">Toutes</option>
            <option value="sunny">Ensoleillé</option>
            <option value="cloudy">Nuageux</option>
            <option value="rainy">Pluvieux</option>
            <option value="windy">Venteux</option>
          </select>
        </div>
      </div>

      <div className="map-view">
        <div className="map-background">
          {zones.map(zone => (
            <div
              key={zone.id}
              className={`map-zone map-zone-${zone.risk}`}
              style={{
                ...zone.position,
                backgroundColor: getRiskColor(zone.risk),
                cursor: 'pointer'
              }}
              onClick={() => handleZoneClick(zone)}
            >
              <div className="zone-label">{zone.name.split(' - ')[0]}</div>
            </div>
          ))}
        </div>
      </div>

      {selectedZone && (
        <div className="map-popup">
          <div className="popup-header">
            <h4>{selectedZone.name}</h4>
            <button 
              className="popup-close"
              onClick={() => setSelectedZone(null)}
            >
              ×
            </button>
          </div>
          <div className="popup-content">
            <div className="popup-item">
              <span className="popup-label">Niveau de risque:</span>
              <span className={`popup-value risk-${selectedZone.risk}`}>
                {selectedZone.risk === 'low' && 'Faible'}
                {selectedZone.risk === 'medium' && 'Modéré'}
                {selectedZone.risk === 'high' && 'Élevé'}
                {selectedZone.risk === 'critical' && 'Critique'}
              </span>
            </div>
            <div className="popup-item">
              <span className="popup-label">PM2.5:</span>
              <span className="popup-value">{selectedZone.pm25} μg/m³</span>
            </div>
            <div className="popup-item">
              <span className="popup-label">NO₂:</span>
              <span className="popup-value">{selectedZone.no2} μg/m³</span>
            </div>
            <div className="popup-item">
              <span className="popup-label">Niveau sonore:</span>
              <span className="popup-value">{selectedZone.sound} dB</span>
            </div>
            <div className="popup-item">
              <span className="popup-label">Densité trafic:</span>
              <span className="popup-value">{selectedZone.traffic}%</span>
            </div>
          </div>
        </div>
      )}

      <div className="map-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#48bb78' }}></div>
          <span>Faible risque</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#ed8936' }}></div>
          <span>Risque modéré</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#f56565' }}></div>
          <span>Risque élevé</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#c53030' }}></div>
          <span>Risque critique</span>
        </div>
      </div>
    </div>
  );
};

export default Map;

