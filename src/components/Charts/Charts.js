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
import './Charts.css';

const Charts = ({ data }) => {
  const [timeSeriesData, setTimeSeriesData] = useState([]);

  useEffect(() => {
    // Générer des données historiques simulées
    const generateData = () => {
      const now = new Date();
      const dataPoints = [];
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        dataPoints.push({
          time: time.getHours() + 'h',
          pm25: 20 + Math.random() * 30,
          no2: 30 + Math.random() * 25,
          sound: 50 + Math.random() * 20,
          traffic: 40 + Math.random() * 40
        });
      }
      
      return dataPoints;
    };

    setTimeSeriesData(generateData());

    // Mettre à jour les données toutes les 2 secondes
    const interval = setInterval(() => {
      setTimeSeriesData(prev => {
        const newData = [...prev.slice(1)];
        const now = new Date();
        newData.push({
          time: now.getHours() + 'h',
          pm25: data.airQuality.pm25,
          no2: data.airQuality.no2,
          sound: data.soundLevel,
          traffic: data.trafficDensity
        });
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [data]);

  return (
    <div className="charts">
      <div className="chart-container">
        <h4>Qualité de l'air (24h)</h4>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={timeSeriesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="time" stroke="#718096" />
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

      <div className="chart-container">
        <h4>Niveau sonore et trafic (24h)</h4>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={timeSeriesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="time" stroke="#718096" />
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
  );
};

export default Charts;

