import { skillsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/components/Skills.css';

export default function Skills() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });

  const allSkills = skillsData[0]?.skills || [];

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid" ref={sectionRef}>
          {allSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className={`skill-card ${isRevealed ? 'reveal-scale revealed' : 'reveal-scale'}`}
                style={{
                  transitionDelay: `${index * 120}ms`,
                  '--level': `${skill.level}%`
                }}
              >
                <div className="skill-icon" style={{ color: skill.color }}>
                  <Icon size={28} />
                </div>
                <span className="skill-name">{skill.name}</span>
                <div className="skill-level">
                  <div
                    className="skill-level-fill"
                    style={{
                      width: isRevealed ? `${skill.level}%` : '0%',
                      transitionDelay: `${index * 120 + 300}ms`
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
