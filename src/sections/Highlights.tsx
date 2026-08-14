import React from 'react';
import { Award, Users, ShieldCheck, Landmark } from 'lucide-react';
import { HIGHLIGHTS } from '../config/siteData';
import './Highlights.css';

export const Highlights: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'award':
        return <Award size={32} className="highlight-icon" />;
      case 'users':
        return <Users size={32} className="highlight-icon" />;
      case 'shield-check':
        return <ShieldCheck size={32} className="highlight-icon" />;
      case 'landmark':
        return <Landmark size={32} className="highlight-icon" />;
      default:
        return <Award size={32} className="highlight-icon" />;
    }
  };

  return (
    <section className="section highlights-section">
      <div className="container">
        <div className="highlights-grid">
          {HIGHLIGHTS.map((item, index) => (
            <div key={index} className="highlight-card">
              <div className="highlight-icon-wrapper">
                {getIcon(item.icon)}
              </div>
              {item.number && <div className="highlight-number">{item.number}</div>}
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
