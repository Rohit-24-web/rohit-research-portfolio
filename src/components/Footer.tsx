import React from 'react';
import { profile } from '../data/profile';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {year} {profile.name} · {profile.location}
        </span>
        <span>Built with React, TypeScript &amp; Vanilla CSS</span>
        <a href="#top" className="editorial-link" onClick={handleBackToTop}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
};
