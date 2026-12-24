import React, { useEffect } from 'react';
import { technicalNotes } from '../data/notes';
import { projects } from '../data/projects';
import { SITE_NAME } from '../data/site';
import { applySeo, buildNoteJsonLd } from '../utils/seo';
import { ArrowLeftIcon } from '../components/Icons';
import { NotFound } from './NotFound';

interface NotePageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

export const NotePage: React.FC<NotePageProps> = ({ slug, onNavigate }) => {
  const index = technicalNotes.findIndex((n) => n.slug === slug);
  const note = index >= 0 ? technicalNotes[index] : undefined;

  useEffect(() => {
    if (!note) return;
    applySeo({
      title: `${note.title} — Notes — ${SITE_NAME}`,
      description: note.summary,
      path: `/notes/${note.slug}`,
      type: 'article',
      jsonLd: buildNoteJsonLd(note),
    });
  }, [note]);

  if (!note) {
    return <NotFound onNavigate={onNavigate} message={`No technical note found for “${slug}”.`} />;
  }

  const relatedProjects = projects.filter((p) => note.relatedProjectSlugs.includes(p.slug));
  const prev = index > 0 ? technicalNotes[index - 1] : undefined;
  const next = index < technicalNotes.length - 1 ? technicalNotes[index + 1] : undefined;

  return (
    <article>
      <header className="page-hero">
        <div className="container">
          <a
            href="/#notes"
            className="breadcrumb"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/#notes');
            }}
          >
            <ArrowLeftIcon size={12} /> Back to technical notes
          </a>
          <div className="page-meta-row">
            <span>Note {note.index}</span>
            <span>{note.category}</span>
            <span>{note.readingTime}</span>
            {note.publishedDate && <span>{note.publishedDate}</span>}
          </div>
          <h1 className="page-title">{note.title}</h1>
          <p className="page-lead">{note.summary}</p>
        </div>
      </header>

      <div className="container">
        <div className="case-layout">
          <aside className="toc" aria-label="Note sections">
            <p className="toc-heading">Sections</p>
            <ol className="toc-list">
              {note.sections.map((sec, i) => (
                <li key={sec.heading}>
                  <a href={`#sec-${i + 1}`}>
                    {String(i + 1).padStart(2, '0')} {sec.heading}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="case-body">
            {note.sections.map((sec, i) => (
              <section key={sec.heading} id={`sec-${i + 1}`} className="case-section">
                <h2>
                  <span className="case-section-num">{String(i + 1).padStart(2, '0')}</span>{' '}
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.code && (
                  <pre className="code-block">
                    <code>{sec.code.snippet}</code>
                  </pre>
                )}
              </section>
            ))}

            {note.references.length > 0 && (
              <section className="case-section">
                <h2>
                  <span className="case-section-num">REF</span> References
                </h2>
                <ul>
                  {note.references.map((ref) => (
                    <li key={ref.citation}>
                      {ref.citation}{' '}
                      {ref.url && (
                        <a href={ref.url} className="inline-link" target="_blank" rel="noopener noreferrer">
                          Link
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {relatedProjects.length > 0 && (
              <section className="case-section">
                <h2>
                  <span className="case-section-num">REL</span> Related projects
                </h2>
                <ul>
                  {relatedProjects.map((p) => (
                    <li key={p.id}>
                      <a
                        href={`/projects/${p.slug}`}
                        className="inline-link"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/projects/${p.slug}`);
                        }}
                      >
                        {p.title}
                      </a>{' '}
                      — {p.domain}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <nav className="pager" aria-label="Note navigation">
          <div>
            {prev && (
              <a
                href={`/notes/${prev.slug}`}
                className="pager-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/notes/${prev.slug}`);
                }}
              >
                <span className="pager-label">← Previous note</span>
                <span className="pager-title">{prev.title}</span>
              </a>
            )}
          </div>
          <div>
            {next && (
              <a
                href={`/notes/${next.slug}`}
                className="pager-link pager-link--next"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/notes/${next.slug}`);
                }}
              >
                <span className="pager-label">Next note →</span>
                <span className="pager-title">{next.title}</span>
              </a>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
};
