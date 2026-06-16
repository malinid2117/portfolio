import { aboutData, personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/components/About.css';

export default function About() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });
  const [statsRef, statsRevealed] = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className={`about-grid`} ref={sectionRef}>
          {/* Image Side — Placeholder */}
          <div className={`about-image-wrapper ${isRevealed ? 'reveal-left revealed' : 'reveal-left'}`}>
            <div className="about-image-container">
              <div className="about-image-placeholder">
                <span className="about-image-initials">
                  {personalInfo.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="about-image-decoration" />
            </div>
          </div>

          {/* Content Side */}
          <div className={`about-content ${isRevealed ? 'reveal-right revealed' : 'reveal-right'}`}>
            <span className="about-label">// About Me</span>
            <h2 className="about-heading">
              Aspiring Developer <br />
              <span className="gradient-text">& Learner</span>
            </h2>
            {aboutData.bio.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="about-text">{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div
          className="about-stats"
          ref={statsRef}
          style={{ marginTop: 'var(--space-3xl)' }}
        >
          {aboutData.stats.map((stat, index) => (
            <div
              key={index}
              className={`about-stat ${statsRevealed ? 'reveal-scale revealed' : 'reveal-scale'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="about-stat-number">{stat.number}</div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
