import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        <FadeInSection>
          <div className="section-header">
            <p className="section-label">{experience.label}</p>
            <h2 className="section-title">{experience.heading}</h2>
            <p className="section-subtitle">{experience.subtitle}</p>
          </div>

          <div className="experience__timeline">
            {experience.items.map((item) => (
              <article key={item.id} className="experience__entry">
                <div className="experience__marker" aria-hidden="true">
                  <Briefcase size={16} />
                </div>

                <div className="experience__card">
                  <div className="experience__header">
                    <div>
                      <h3 className="experience__role">{item.role}</h3>
                      <p className="experience__org">
                        {item.organization}
                        {item.affiliation ? ` — ${item.affiliation}` : ''}
                      </p>
                    </div>
                    {item.employmentType && (
                      <span className="experience__badge">{item.employmentType}</span>
                    )}
                  </div>

                  <div className="experience__meta">
                    <span className="experience__meta-item">
                      <Calendar size={14} aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                    <span className="experience__meta-item">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>

                  <p className="experience__summary">{item.summary}</p>

                  <ul className="experience__responsibilities">
                    {item.responsibilities.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
