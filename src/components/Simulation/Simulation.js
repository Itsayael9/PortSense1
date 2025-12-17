import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import './Simulation.css';

const Simulation = () => {
  const [scenario, setScenario] = useState('normal');
  const [simulationData, setSimulationData] = useState([]);
  const [predictions, setPredictions] = useState({
    peakTime: '14h00',
    criticalZones: ['Zone D - Terminal Sud', 'Zone C - Zone de chargement'],
    maxPM25: 75,
    maxSound: 82,
    maxTraffic: 92
  });

  const scenarios = {
    normal: {
      name: 'Conditions normales',
      description: 'Trafic et météo standards',
      multiplier: 1
    },
    peak: {
      name: 'Heure de pointe',
      description: 'Trafic intense, conditions normales',
      multiplier: 1.5
    },
    weather: {
      name: 'Météo défavorable',
      description: 'Vent faible, accumulation de polluants',
      multiplier: 1.3
    },
    traffic: {
      name: 'Augmentation du trafic',
      description: '+30% de trafic, conditions normales',
      multiplier: 1.8
    },
    combined: {
      name: 'Scénario combiné',
      description: 'Heure de pointe + météo défavorable',
      multiplier: 2.2
    }
  };

  useEffect(() => {
    const generateSimulationData = () => {
      const baseData = [];
      const multiplier = scenarios[scenario].multiplier;
      
      for (let hour = 0; hour < 24; hour++) {
        const basePM25 = 20 + Math.sin((hour - 6) / 12 * Math.PI) * 15;
        const baseNO2 = 30 + Math.sin((hour - 6) / 12 * Math.PI) * 12;
        const baseSound = 50 + Math.sin((hour - 8) / 10 * Math.PI) * 15;
        const baseTraffic = 40 + Math.sin((hour - 7) / 9 * Math.PI) * 25;

        baseData.push({
          hour: hour + 'h',
          pm25: Math.max(10, basePM25 * multiplier + (Math.random() - 0.5) * 5),
          no2: Math.max(15, baseNO2 * multiplier + (Math.random() - 0.5) * 5),
          sound: Math.max(40, baseSound * multiplier + (Math.random() - 0.5) * 3),
          traffic: Math.max(30, Math.min(100, baseTraffic * multiplier + (Math.random() - 0.5) * 5))
        });
      }

      setSimulationData(baseData);

      // Calculer les prédictions
      const maxPM25 = Math.max(...baseData.map(d => d.pm25));
      const maxSound = Math.max(...baseData.map(d => d.sound));
      const maxTraffic = Math.max(...baseData.map(d => d.traffic));
      const peakIndex = baseData.findIndex(d => d.pm25 === maxPM25);

      setPredictions({
        peakTime: baseData[peakIndex].hour,
        criticalZones: maxPM25 > 60 ? ['Zone D - Terminal Sud', 'Zone C - Zone de chargement'] : 
                       maxPM25 > 45 ? ['Zone C - Zone de chargement'] : [],
        maxPM25: maxPM25.toFixed(1),
        maxSound: maxSound.toFixed(0),
        maxTraffic: maxTraffic.toFixed(0)
      });
    };

    generateSimulationData();
  }, [scenario]);

  return (
    <div className="simulation">
      <div className="simulation-header">
        <h2>Simulation & Prédiction</h2>
        <p className="simulation-subtitle">
          Testez différents scénarios pour anticiper les impacts environnementaux
        </p>
      </div>

      <div className="scenario-selector">
        <h3>Sélectionner un scénario</h3>
        <div className="scenario-buttons">
          {Object.entries(scenarios).map(([key, value]) => (
            <button
              key={key}
              className={`scenario-button ${scenario === key ? 'active' : ''}`}
              onClick={() => setScenario(key)}
            >
              <div className="scenario-name">{value.name}</div>
              <div className="scenario-desc">{value.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="predictions-panel">
        <h3>Prédictions du scénario</h3>
        <div className="predictions-grid">
          <div className="prediction-card">
            <div className="prediction-icon">⏰</div>
            <div className="prediction-label">Heure de pic prévue</div>
            <div className="prediction-value">{predictions.peakTime}</div>
          </div>
          <div className="prediction-card">
            <div className="prediction-icon">🌫️</div>
            <div className="prediction-label">PM2.5 maximum</div>
            <div className="prediction-value">{predictions.maxPM25} μg/m³</div>
          </div>
          <div className="prediction-card">
            <div className="prediction-icon">🔊</div>
            <div className="prediction-label">Niveau sonore max</div>
            <div className="prediction-value">{predictions.maxSound} dB</div>
          </div>
          <div className="prediction-card">
            <div className="prediction-icon">🚗</div>
            <div className="prediction-label">Trafic maximum</div>
            <div className="prediction-value">{predictions.maxTraffic}%</div>
          </div>
        </div>

        {predictions.criticalZones.length > 0 && (
          <div className="critical-zones">
            <h4>Zones critiques prévues:</h4>
            <ul>
              {predictions.criticalZones.map((zone, index) => (
                <li key={index}>{zone}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="simulation-charts">
        <div className="chart-section">
          <h3>Prédiction qualité de l'air (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={simulationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="hour" stroke="#718096" />
              <YAxis stroke="#718096" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="pm25" 
                stroke="#f56565" 
                fill="#f56565" 
                fillOpacity={0.6}
                name="PM2.5 (μg/m³)"
              />
              <Area 
                type="monotone" 
                dataKey="no2" 
                stroke="#ed8936" 
                fill="#ed8936" 
                fillOpacity={0.6}
                name="NO₂ (μg/m³)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-section">
          <h3>Prédiction niveau sonore et trafic (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={simulationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="hour" stroke="#718096" />
              <YAxis stroke="#718096" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="sound" 
                stroke="#667eea" 
                strokeWidth={2}
                dot={{ r: 4 }}
                name="Niveau sonore (dB)"
              />
              <Line 
                type="monotone" 
                dataKey="traffic" 
                stroke="#764ba2" 
                strokeWidth={2}
                dot={{ r: 4 }}
                name="Densité trafic (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Simulation;

