import React, { useEffect } from 'react';
import { SITE_NAME } from '../data/site';
import { applySeo } from '../utils/seo';

interface NotFoundProps {
  onNavigate: (to: string) => void;
  message?: string;
}

export const NotFound: React.FC<NotFoundProps> = ({
  onNavigate,
  message = 'The requested page does not exist or has moved.',
}) => {
  useEffect(() => {
    applySeo({
      title: `Page Not Found — ${SITE_NAME}`,
      description: 'The requested page could not be found.',
      path: '/404',
    });
  }, []);

  return (
    <section className="not-found">
      <div className="container">
        <div className="not-found-code">ERROR 404</div>
        <h1 className="page-title">Page not found.</h1>
        <p className="page-lead">{message}</p>
        <div className="page-actions" style={{ marginTop: '2rem' }}>
          <a
            href="/"
            className="editorial-link editorial-link--accent"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            Return to homepage
          </a>
          <a
            href="/#projects"
            className="editorial-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/#projects');
            }}
          >
            Browse projects
          </a>
        </div>
      </div>
    </section>
  );
};
