import React, { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { MetricsStrip } from '../components/MetricsStrip';
import { ProjectIndex } from '../components/ProjectIndex';
import { PublicationList } from '../components/PublicationList';
import { TechnicalNotes } from '../components/TechnicalNotes';
import { Experience } from '../components/Experience';
import { Contact } from '../components/Contact';
import { applySeo, buildPersonJsonLd } from '../utils/seo';
import { SITE_NAME, SITE_DESCRIPTION } from '../data/site';

interface HomeProps {
  onNavigate: (to: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  useEffect(() => {
    applySeo({
      title: `${SITE_NAME} — Machine Learning, Signals & Systems`,
      description: SITE_DESCRIPTION,
      path: '/',
      type: 'website',
      jsonLd: buildPersonJsonLd(),
    });
  }, []);

  return (
    <>
      <Hero onNavigate={onNavigate} />
      <MetricsStrip />
      <ProjectIndex onNavigate={onNavigate} />
      <PublicationList onNavigate={onNavigate} />
      <TechnicalNotes onNavigate={onNavigate} />
      <Experience />
      <Contact />
    </>
  );
};
