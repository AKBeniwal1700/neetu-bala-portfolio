import { BookMarked, FolderTree, Laptop, Users } from 'lucide-react';
import { portfolioData, type SkillGroup } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

function renderSkillIcon(icon: SkillGroup['icon']) {
  switch (icon) {
    case 'books':
      return <BookMarked size={20} />;
    case 'catalog':
      return <FolderTree size={20} />;
    case 'readers':
      return <Users size={20} />;
    case 'digital':
      return <Laptop size={20} />;
  }
}

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <FadeInSection>
          <div className="section-header">
            <p className="section-label">{skills.label}</p>
            <h2 className="section-title">{skills.heading}</h2>
            <p className="section-subtitle">{skills.subtitle}</p>
          </div>

          <div className="skills__grid">
            {skills.groups.map((group) => (
              <article key={group.id} className="skills__card">
                <div className="skills__card-header">
                  <span className="skills__icon" aria-hidden="true">
                    {renderSkillIcon(group.icon)}
                  </span>
                  <h3 className="skills__card-title">{group.title}</h3>
                </div>
                <ul className="skills__list">
                  {group.items.map((skill) => (
                    <li key={skill} className="skills__item">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
