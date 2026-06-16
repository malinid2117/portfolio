import { FaGithub, FaArrowUp } from 'react-icons/fa';
import { personalInfo, navLinks } from '../data/portfolioData';
import '../styles/components/Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-content">
          <a href="#" className="footer-logo" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
            {'<DD />'}
          </a>

          <nav className="footer-nav">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="footer-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <p className="footer-copyright">
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
            <button className="footer-back-to-top" onClick={scrollToTop} aria-label="Back to top" id="back-to-top">
              <FaArrowUp size={12} />
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
