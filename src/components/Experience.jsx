import { experienceData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/components/Experience.css';

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            My professional journey and the milestones along the way
          </p>
        </div>

        <div className="timeline">
          {experienceData.map((item, index) => (
            <TimelineItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.2 });
  const revealClass = index % 2 === 0 ? 'reveal-left' : 'reveal-right';

  return (
    <div
      className="timeline-item"
      ref={ref}
    >
      <div className="timeline-dot" />
      <div className={`timeline-card ${isRevealed ? `${revealClass} revealed` : revealClass}`}>
        <span className="timeline-date">{item.date}</span>
        <h3 className="timeline-role">{item.role}</h3>
        <p className="timeline-company">{item.company}</p>
        <p className="timeline-description">{item.description}</p>
        <div className="timeline-tech">
          {item.technologies.map((tech) => (
            <span key={tech} className="timeline-tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
