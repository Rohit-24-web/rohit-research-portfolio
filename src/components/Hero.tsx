import React from 'react';
import { profile } from '../data/profile';
import { ArrowUpRightIcon } from './Icons';

interface HeroProps {
  onNavigate: (to: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const handleInternal = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <section className="hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-kicker">
          <span>{profile.role}</span>
          <span>{profile.location}</span>
          <span>Expected graduation {profile.expectedGraduation}</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line">{profile.headlineLines[0]}</span>
          <span className="hero-title-line hero-title-line--accent">
            {profile.headlineLines[1]}
          </span>
        </h1>

        <div className="hero-grid">
          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-links" aria-label="Primary actions">
            <a
              href="/#projects"
              className="editorial-link editorial-link--accent"
              onClick={(e) => handleInternal(e, '/#projects')}
            >
              View projects
            </a>
            <a
              href="/research"
              className="editorial-link"
              onClick={(e) => handleInternal(e, '/research')}
            >
              Research
            </a>
            <a
              href={profile.githubUrl}
              className="editorial-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRightIcon size={12} />
            </a>
            <a href={`mailto:${profile.email}`} className="editorial-link">
              Email
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                className="editorial-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.resumeLabel ?? 'Download CV'}
              </a>
            )}
          </div>
        </div>

        <div className="hero-interests" aria-label="Research interests">
          <span className="hero-interests-label">Interests</span>
          <div className="hero-interests-list">
            {profile.researchInterests.map((interest) => (
              <span key={interest} className="hero-interest-item">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
