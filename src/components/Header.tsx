import React, { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import type { ParsedRoute } from '../hooks/useRouter';
import { MenuIcon, CloseIcon } from './Icons';

interface HeaderProps {
  route: ParsedRoute;
  activeSection: string;
  onNavigate: (to: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ route, activeSection, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (to.startsWith('mailto:') || to.startsWith('http')) return;
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(to);
  };

  const isProjectsActive =
    route.kind === 'project' || (route.kind === 'home' && activeSection === 'projects');
  const isResearchActive =
    route.kind === 'research' || (route.kind === 'home' && activeSection === 'publications');
  const isContactActive = route.kind === 'home' && activeSection === 'contact';

  const navItems = [
    { label: 'Projects', href: '/#projects', active: isProjectsActive },
    { label: 'Research', href: '/research', active: isResearchActive },
    { label: 'Notes', href: '/#notes', active: route.kind === 'note' || (route.kind === 'home' && activeSection === 'notes') },
    { label: 'Contact', href: '/#contact', active: isContactActive },
  ];

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="/"
            className="brand"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label={`${profile.name} — Home`}
          >
            <span>{profile.name}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link${item.active ? ' nav-link--active' : ''}`}
                aria-current={item.active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                className="nav-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            )}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`nav-link${item.active ? ' nav-link--active' : ''}`}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => handleLinkClick(e, item.href)}
          >
            {item.label}
          </a>
        ))}
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            className="nav-link"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
          >
            Resume
          </a>
        )}
      </nav>
    </>
  );
};
