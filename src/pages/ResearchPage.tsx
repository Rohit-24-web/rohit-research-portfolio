import React, { useEffect } from 'react';
import { PublicationList } from '../components/PublicationList';
import { publications } from '../data/publications';
import { SITE_NAME } from '../data/site';
import { applySeo, buildPublicationJsonLd } from '../utils/seo';
import { ArrowLeftIcon } from '../components/Icons';

interface ResearchPageProps {
  onNavigate: (to: string) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    const published = publications.filter((p) => p.status === 'Published');
    applySeo({
      title: `Research & Publications — ${SITE_NAME}`,
      description:
        'Peer-reviewed publications, posted preprints, manuscripts under review, and public reproducibility datasets by Rohit Palanisamy.',
      path: '/research',
      type: 'website',
      jsonLd: published.map((p) => buildPublicationJsonLd(p)),
    });
  }, []);

  return (
    <div>
      <header className="page-hero">
        <div className="container">
          <a
            href="/"
            className="breadcrumb"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            <ArrowLeftIcon size={12} /> Home
          </a>
          <div className="page-meta-row">
            <span>Research Archive</span>
            <span>Biomedical Signals · Healthcare AI · Remote Sensing</span>
          </div>
          <h1 className="page-title">Publications &amp; artifacts</h1>
          <p className="page-lead">
            Full abstracts, key findings, BibTeX entries, and reproducibility packages. Publication
            statuses strictly distinguish peer-reviewed journal articles from preprints and
            manuscripts under review.
          </p>
        </div>
      </header>

      <section className="container" style={{ paddingBlock: '3rem 4.5rem' }}>
        <PublicationList
          onNavigate={onNavigate}
          showSectionWrapper={false}
          showAbstracts
        />
      </section>
    </div>
  );
};
