import { portfolioData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <FadeInSection>
          <div className="section-header">
            <p className="section-label">{about.label}</p>
            <h2 className="section-title">{about.heading}</h2>
          </div>

          <div className="about__grid">
            <div className="about__narrative">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="about__paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="about__pillars" aria-label="Professional Focus Areas">
              {about.focusAreas.map((area) => (
                <div key={area.title} className="about__pillar-card">
                  <h3 className="about__pillar-title">{area.title}</h3>
                  <p className="about__pillar-detail">{area.detail}</p>
                </div>
              ))}
            </aside>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
