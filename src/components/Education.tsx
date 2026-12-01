import { Award, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section">
      <div className="container">
        <FadeInSection>
          <div className="section-header">
            <p className="section-label">{education.label}</p>
            <h2 className="section-title">{education.heading}</h2>
            <p className="section-subtitle">{education.subtitle}</p>
          </div>

          <div className="education__list">
            {education.items.map((item) => (
              <article
                key={item.id}
                className={`education__card ${item.featured ? 'education__card--featured' : ''}`}
              >
                <div className="education__top">
                  <div className="education__heading-group">
                    <div className="education__icon" aria-hidden="true">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      {item.shortLabel && (
                        <span className="education__tag">{item.shortLabel}</span>
                      )}
                      <h3 className="education__degree">{item.degree}</h3>
                      <p className="education__institution">
                        {item.institution} • {item.location}
                      </p>
                    </div>
                  </div>

                  <div className="education__meta">
                    <span className="education__period">{item.period}</span>
                    <span className="education__score">
                      <Award size={14} aria-hidden="true" />
                      <span>{item.score}</span>
                    </span>
                  </div>
                </div>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="education__highlights" aria-label="Key coursework">
                    {item.highlights.map((subject) => (
                      <li key={subject} className="education__highlight-chip">
                        {subject}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
