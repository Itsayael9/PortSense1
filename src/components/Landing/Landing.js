import React from 'react';
import './Landing.css';

const Landing = ({ onNavigate }) => {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-content">
          <h2 className="hero-title">Surveillez l'environnement de votre port en temps réel</h2>
          <p className="hero-description">
            PortSense vous permet de monitorer la qualité de l'air, le niveau sonore 
            et la densité du trafic pour prendre des décisions éclairées.
          </p>
        </div>
      </section>

      <section className="problem-section">
        <h3 className="section-title">Les défis environnementaux du port</h3>
        <div className="problem-cards">
          <div className="problem-card">
            <div className="problem-icon">🌫️</div>
            <h4>Pollution atmosphérique</h4>
            <p>
              Émissions de particules fines (PM2.5), oxydes d'azote (NO₂) 
              et autres polluants affectant la qualité de l'air.
            </p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🚗</div>
            <h4>Trafic intense</h4>
            <p>
              Densité élevée de véhicules et de navires créant des congestions 
              et augmentant les émissions.
            </p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🔊</div>
            <h4>Pollution sonore</h4>
            <p>
              Niveaux sonores élevés dus aux activités portuaires, 
              impactant les riverains et la faune marine.
            </p>
          </div>
        </div>
      </section>

      <section className="map-preview">
        <h3 className="section-title">Visualisation du port</h3>
        <div className="map-container">
          <div className="map-placeholder">
            <div className="map-zone zone-low">Zone A - Faible risque</div>
            <div className="map-zone zone-medium">Zone B - Risque modéré</div>
            <div className="map-zone zone-high">Zone C - Risque élevé</div>
            <div className="map-zone zone-critical">Zone D - Critique</div>
          </div>
        </div>
      </section>

      <section className="benefits-section">
        <h3 className="section-title">Bénéfices clés</h3>
        <div className="benefits-grid">
          <div className="benefit-item">
            <span className="benefit-check">✓</span>
            <p>Surveillance en temps réel de la qualité de l'air</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-check">✓</span>
            <p>Alertes automatiques pour les zones critiques</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-check">✓</span>
            <p>Prédictions basées sur l'IA pour anticiper les pics</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-check">✓</span>
            <p>Visualisation interactive avec cartes et graphiques</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-check">✓</span>
            <p>Simulation de scénarios pour planification</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-check">✓</span>
            <p>Rapports détaillés pour la conformité réglementaire</p>
          </div>
        </div>
        <button className="cta-button" onClick={() => onNavigate('dashboard')}>
          Accéder au dashboard
        </button>
      </section>
    </div>
  );
};

export default Landing;

