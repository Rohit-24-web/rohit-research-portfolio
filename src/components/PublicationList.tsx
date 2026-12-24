import React, { useState } from 'react';
import { publications, researchArtifacts } from '../data/publications';
import { copyTextToClipboard } from '../utils/metrics';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';

interface PublicationListProps {
  onNavigate: (to: string) => void;
  showSectionWrapper?: boolean;
  showAbstracts?: boolean;
}

function getStatusClass(status: string): string {
  if (status === 'Published') return 'pub-status pub-status--published';
  if (status === 'Preprint' || status === 'Under review') return 'pub-status pub-status--review';
  return 'pub-status';
}

export const PublicationList: React.FC<PublicationListProps> = ({
  onNavigate,
  showSectionWrapper = true,
  showAbstracts = false,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyBibtex = async (id: string, bibtex: string) => {
    const ok = await copyTextToClipboard(bibtex);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2400);
    }
  };

  const content = (
    <>
      <ul className="pub-list">
        {publications.map((pub) => (
          <li key={pub.id} className="pub-item">
            <div className="pub-meta-col">
              <span className={getStatusClass(pub.status)}>{pub.status}</span>
              <span className="pub-year">{pub.publishedDate ?? pub.year}</span>
              {pub.manuscriptId && <span className="pub-year">ID: {pub.manuscriptId}</span>}
            </div>

            <div>
              <h3 className="pub-title">{pub.title}</h3>
              <p className="pub-authors">
                {pub.authors.map((author, idx) => (
                  <React.Fragment key={author}>
                    {idx > 0 ? ', ' : ''}
                    {author === pub.highlightAuthor ? <strong>{author}</strong> : author}
                  </React.Fragment>
                ))}
              </p>
              <p className="pub-venue">
                {pub.venue}
                {pub.venueDetail ? ` — ${pub.venueDetail}` : ''}
              </p>

              {showAbstracts && pub.abstract && <p className="pub-abstract">{pub.abstract}</p>}

              {showAbstracts && pub.keyFindings && pub.keyFindings.length > 0 && (
                <ul className="pub-findings">
                  {pub.keyFindings.map((finding) => (
                    <li key={finding}>{finding}</li>
                  ))}
                </ul>
              )}

              <div className="pub-links">
                {pub.url && (
                  <a
                    href={pub.url}
                    className="editorial-link editorial-link--accent"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pub.status === 'Published' ? 'Publisher page' : 'Preprint page'}
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {pub.doi && (
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    className="editorial-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    DOI: {pub.doi}
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {pub.figshareUrl && (
                  <a
                    href={pub.figshareUrl}
                    className="editorial-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Figshare dataset
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {pub.codeUrl && (
                  <a
                    href={pub.codeUrl}
                    className="editorial-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {pub.relatedProjectSlug && (
                  <a
                    href={`/projects/${pub.relatedProjectSlug}`}
                    className="editorial-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/projects/${pub.relatedProjectSlug}`);
                    }}
                  >
                    Case study
                  </a>
                )}
                <button
                  type="button"
                  className={`action-btn${copiedId === pub.id ? ' action-btn--success' : ''}`}
                  onClick={() => handleCopyBibtex(pub.id, pub.bibtex)}
                  aria-label={`Copy BibTeX citation for ${pub.title}`}
                >
                  {copiedId === pub.id ? (
                    <>
                      <CheckIcon size={12} /> Copied BibTeX
                    </>
                  ) : (
                    <>
                      <CopyIcon size={12} /> Copy BibTeX
                    </>
                  )}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="sub-section-heading">Public Research Artifacts &amp; Datasets</h3>
      <ul className="artifact-list">
        {researchArtifacts.map((artifact) => (
          <li key={artifact.id} className="artifact-item">
            <div className="pub-meta-col">
              <span className="pub-status">{artifact.type}</span>
              <span className="pub-year">
                {artifact.releasedDate ?? artifact.year}
                {artifact.version ? ` · ${artifact.version}` : ''}
              </span>
            </div>
            <div>
              <h4 className="pub-title" style={{ fontSize: '1.3rem' }}>
                {artifact.title}
              </h4>
              <p className="pub-abstract" style={{ marginTop: '0.45rem' }}>
                {artifact.description}
              </p>
              <div className="pub-links">
                <a
                  href={artifact.url}
                  className="editorial-link editorial-link--accent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {artifact.doi ? `DOI: ${artifact.doi}` : 'Open repository'}
                  <ArrowUpRightIcon size={12} />
                </a>
                {artifact.license && <span className="pub-year">{artifact.license}</span>}
                {artifact.sizeNote && <span className="pub-year">{artifact.sizeNote}</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );

  if (!showSectionWrapper) {
    return content;
  }

  return (
    <section id="publications" className="section" aria-labelledby="publications-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-index">02 / Publications</span>
          <div className="section-heading-group">
            <h2 id="publications-heading" className="section-title">
              Papers &amp; manuscripts
            </h2>
            <p className="section-subtitle">
              Peer-reviewed articles, posted preprints, and manuscripts under review are labeled
              separately alongside public reproducibility artifacts.{' '}
              <a
                href="/research"
                className="inline-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/research');
                }}
              >
                View full research archive
              </a>
              .
            </p>
          </div>
        </div>
        {content}
      </div>
    </section>
  );
};
