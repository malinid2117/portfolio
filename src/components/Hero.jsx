import { useState, useEffect, useCallback } from 'react';
import { FaGithub, FaArrowDown } from 'react-icons/fa';
import ParticleBackground from './ParticleBackground';
import { personalInfo } from '../data/portfolioData';
import '../styles/components/Hero.css';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = personalInfo.roles;

  const tick = useCallback(() => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      setDisplayText(currentRole.substring(0, displayText.length - 1));
    } else {
      setDisplayText(currentRole.substring(0, displayText.length + 1));
    }

    if (!isDeleting && displayText === currentRole) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }
  }, [displayText, roleIndex, isDeleting, roles]);

  useEffect(() => {
    const speed = isDeleting ? 50 : 100;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting]);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <ParticleBackground />

      <div className="hero-content">
        <span className="hero-greeting">{personalInfo.greeting}</span>

        {/* Placeholder Profile Image */}
        <div className="hero-avatar">
          <div className="hero-avatar-placeholder">
            <span className="hero-avatar-initials">
              {personalInfo.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        </div>

        <h1 className="hero-name">
          <span className="gradient-text">{personalInfo.name}</span>
        </h1>

        <div className="hero-title">
          <span>{displayText}</span>
          <span className="hero-typing-cursor" />
        </div>

        <p className="hero-description">
          {personalInfo.description}
        </p>

        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={scrollToProjects} id="hero-cta-projects">
            View My Work
            <FaArrowDown size={14} />
          </button>
          <button className="btn btn-secondary" onClick={scrollToAbout} id="hero-cta-about">
            About Me
          </button>
        </div>

        {/* GitHub Link Only */}
        <div className="hero-socials">
          <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="hero-social-link" aria-label="GitHub">
            <FaGithub />
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-mouse" />
        <span>Scroll Down</span>
      </div>
    </section>
  );
}
