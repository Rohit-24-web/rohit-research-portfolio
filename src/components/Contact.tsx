import React, { useState } from 'react';
import { profile } from '../data/profile';
import { socials } from '../data/socials';
import { copyTextToClipboard } from '../utils/metrics';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(profile.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-index">05 / Contact</span>
          <div className="section-heading-group">
            <h2 id="contact-heading" className="section-title">
              Correspondence
            </h2>
            <p className="section-subtitle">
              Open to research collaborations, graduate-program inquiries, international internships,
              and AI/ML or data engineering roles.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div>
            <p className="drawer-label">Email</p>
            <div className="contact-email-row">
              <a href={`mailto:${profile.email}`} className="contact-email-link">
                {profile.email}
              </a>
              <button
                type="button"
                className={`action-btn${copied ? ' action-btn--success' : ''}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <CheckIcon size={12} /> Copied
                  </>
                ) : (
                  <>
                    <CopyIcon size={12} /> Copy email
                  </>
                )}
              </button>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </p>
          </div>

          <div>
            <p className="drawer-label" style={{ marginBottom: '0.6rem' }}>
              Verified Profiles
            </p>
            <ul className="social-list">
              {socials
                .filter((s) => s.verified)
                .map((social) => (
                  <li key={social.id} className="social-item">
                    <a
                      href={social.url}
                      className="social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{social.label}</span>
                      <span className="social-handle">
                        {social.handle}
                        <ArrowUpRightIcon size={12} />
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
