import React from 'react';
import './Alerts.css';

const Alerts = ({ data }) => {
  const getAlerts = () => {
    const alerts = [];

    if (data.airQuality.pm25 > 50) {
      alerts.push({
        type: 'critical',
        icon: '🌫️',
        title: 'Qualité de l\'air élevée',
        message: `PM2.5 à ${data.airQuality.pm25.toFixed(1)} μg/m³ - Seuil dépassé`,
        time: 'Il y a 2 min'
      });
    } else if (data.airQuality.pm25 > 35) {
      alerts.push({
        type: 'warning',
        icon: '⚠️',
        title: 'Attention qualité de l\'air',
        message: `PM2.5 à ${data.airQuality.pm25.toFixed(1)} μg/m³ - Surveillance renforcée`,
        time: 'Il y a 5 min'
      });
    }

    if (data.soundLevel > 70) {
      alerts.push({
        type: 'critical',
        icon: '🔊',
        title: 'Niveau sonore critique',
        message: `${data.soundLevel.toFixed(0)} dB - Niveau élevé détecté`,
        time: 'Il y a 1 min'
      });
    } else if (data.soundLevel > 60) {
      alerts.push({
        type: 'warning',
        icon: '⚠️',
        title: 'Niveau sonore modéré',
        message: `${data.soundLevel.toFixed(0)} dB - Surveillance active`,
        time: 'Il y a 3 min'
      });
    }

    if (data.trafficDensity > 75) {
      alerts.push({
        type: 'critical',
        icon: '🚗',
        title: 'Trafic saturé',
        message: `Densité à ${data.trafficDensity.toFixed(0)}% - Congestion importante`,
        time: 'Il y a 2 min'
      });
    } else if (data.trafficDensity > 60) {
      alerts.push({
        type: 'warning',
        icon: '⚠️',
        title: 'Trafic dense',
        message: `Densité à ${data.trafficDensity.toFixed(0)}% - Augmentation du trafic`,
        time: 'Il y a 4 min'
      });
    }

    if (data.airQuality.no2 > 50) {
      alerts.push({
        type: 'critical',
        icon: '🌫️',
        title: 'NO₂ élevé',
        message: `NO₂ à ${data.airQuality.no2.toFixed(1)} μg/m³ - Seuil critique`,
        time: 'Il y a 1 min'
      });
    }

    return alerts.length > 0 ? alerts : [{
      type: 'info',
      icon: '✓',
      title: 'Tout est normal',
      message: 'Aucune alerte active - Tous les paramètres sont dans les normes',
      time: 'Maintenant'
    }];
  };

  const alerts = getAlerts();

  return (
    <div className="alerts">
      {alerts.map((alert, index) => (
        <div key={index} className={`alert alert-${alert.type}`}>
          <div className="alert-icon">{alert.icon}</div>
          <div className="alert-content">
            <div className="alert-title">{alert.title}</div>
            <div className="alert-message">{alert.message}</div>
            <div className="alert-time">{alert.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Alerts;

