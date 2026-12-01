import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="section section-alt">
      <div className="container">
        <FadeInSection>
          <div className="section-header">
            <p className="section-label">{achievements.label}</p>
            <h2 className="section-title">{achievements.heading}</h2>
            <p className="section-subtitle">{achievements.subtitle}</p>
          </div>

          <div className="achievements__grid">
            {achievements.items.map((item) => (
              <article key={item.id} className="achievements__card">
                <div className="achievements__top">
                  <span className="achievements__icon" aria-hidden="true">
                    <Award size={18} />
                  </span>
                  <span className="achievements__year">{item.year}</span>
                </div>
                <h3 className="achievements__title">{item.title}</h3>
                <p className="achievements__issuer">{item.issuer}</p>
                <p className="achievements__description">{item.description}</p>
              </article>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
