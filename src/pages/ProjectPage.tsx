import React, { useEffect } from 'react';
import { projects } from '../data/projects';
import { technicalNotes } from '../data/notes';
import { SITE_NAME } from '../data/site';
import { applySeo, buildProjectJsonLd } from '../utils/seo';
import { ArrowLeftIcon, ArrowUpRightIcon } from '../components/Icons';
import { NotFound } from './NotFound';

interface ProjectPageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

interface TocItem {
  id: string;
  num: string;
  label: string;
}

export const ProjectPage: React.FC<ProjectPageProps> = ({ slug, onNavigate }) => {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;

  useEffect(() => {
    if (!project) return;
    applySeo({
      title: `${project.title} — ${SITE_NAME}`,
      description: project.summary,
      path: `/projects/${project.slug}`,
      type: 'article',
      jsonLd: buildProjectJsonLd(project),
    });
  }, [project]);

  if (!project) {
    return <NotFound onNavigate={onNavigate} message={`No project found for “${slug}”.`} />;
  }

  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  const relatedNotes = project.relatedNoteSlugs
    ? technicalNotes.filter((n) => project.relatedNoteSlugs?.includes(n.slug))
    : [];

  const toc: TocItem[] = [];
  let secNum = 0;
  const nextNum = () => {
    secNum += 1;
    return String(secNum).padStart(2, '0');
  };

  if (project.objective || project.summary) toc.push({ id: 'overview', num: nextNum(), label: 'Overview' });
  if (project.problemStatement) toc.push({ id: 'problem', num: nextNum(), label: 'Research problem' });
  if (project.motivation) toc.push({ id: 'motivation', num: nextNum(), label: 'Motivation' });
  if (project.datasets && project.datasets.length > 0) toc.push({ id: 'dataset', num: nextNum(), label: 'Dataset' });
  if (project.approach || (project.methodology && project.methodology.length > 0))
    toc.push({ id: 'methodology', num: nextNum(), label: 'Methodology' });
  if (project.architectureOverview || (project.architectureDiagram && project.architectureDiagram.length > 0))
    toc.push({ id: 'architecture', num: nextNum(), label: 'Architecture' });
  if (project.verifiedOutcomes && project.verifiedOutcomes.length > 0)
    toc.push({ id: 'results', num: nextNum(), label: 'Verified outcomes' });
  if (project.comparisonTable) toc.push({ id: 'comparison', num: nextNum(), label: 'Comparison' });
  if (project.individualContribution) toc.push({ id: 'contribution', num: nextNum(), label: 'Contribution' });
  if (project.limitations && project.limitations.length > 0)
    toc.push({ id: 'limitations', num: nextNum(), label: 'Limitations' });
  if (project.reproducibility) toc.push({ id: 'reproducibility', num: nextNum(), label: 'Reproducibility' });
  if (project.links.length > 0 || relatedNotes.length > 0)
    toc.push({ id: 'artifacts', num: nextNum(), label: 'Sources & notes' });

  const numFor = (id: string) => toc.find((t) => t.id === id)?.num ?? '';

  return (
    <article>
      <header className="page-hero">
        <div className="container">
          <a
            href="/#projects"
            className="breadcrumb"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/#projects');
            }}
          >
            <ArrowLeftIcon size={12} /> Back to project index
          </a>

          <div className="page-meta-row">
            <span>Case Study {project.index}</span>
            <span>{project.domain}</span>
            <span>{project.status}</span>
            <span>{project.year}</span>
          </div>

          <h1 className="page-title">{project.title}</h1>
          <p className="page-lead">{project.summary}</p>

          <div className="page-actions">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                className={`editorial-link${link.kind === 'paper' || link.kind === 'demo' ? ' editorial-link--accent' : ''}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ArrowUpRightIcon size={12} />
              </a>
            ))}
          </div>
        </div>
      </header>

      <div className="container">
        <div className="case-layout">
          <aside className="toc" aria-label="Table of contents">
            <p className="toc-heading">Contents</p>
            <ol className="toc-list">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    {item.num} {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="case-body">
            {(project.objective || project.summary) && (
              <section id="overview" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('overview')}</span> Overview
                </h2>
                <p>{project.objective ?? project.summary}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--muted)' }}>
                  Stack: {project.technology.join(' · ')}
                </p>
              </section>
            )}

            {project.problemStatement && (
              <section id="problem" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('problem')}</span> Research problem
                </h2>
                <p>{project.problemStatement}</p>
              </section>
            )}

            {project.motivation && (
              <section id="motivation" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('motivation')}</span> Motivation
                </h2>
                <p>{project.motivation}</p>
              </section>
            )}

            {project.datasets && project.datasets.length > 0 && (
              <section id="dataset" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('dataset')}</span> Dataset
                </h2>
                <ul>
                  {project.datasets.map((ds) => (
                    <li key={ds.name}>
                      {ds.url ? (
                        <a href={ds.url} className="inline-link" target="_blank" rel="noopener noreferrer">
                          {ds.name}
                        </a>
                      ) : (
                        <strong>{ds.name}</strong>
                      )}
                      {ds.source ? ` (${ds.source})` : ''}
                      {ds.scale ? ` — ${ds.scale}` : ''}
                      {ds.license ? ` · License: ${ds.license}` : ''}
                      {ds.notes ? `. ${ds.notes}` : ''}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(project.approach || (project.methodology && project.methodology.length > 0)) && (
              <section id="methodology" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('methodology')}</span> Methodology
                </h2>
                {project.approach && <p>{project.approach}</p>}
                {project.methodology && project.methodology.length > 0 && (
                  <ul>
                    {project.methodology.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {(project.architectureOverview || (project.architectureDiagram && project.architectureDiagram.length > 0)) && (
              <section id="architecture" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('architecture')}</span> System architecture
                </h2>
                {project.architectureOverview && <p>{project.architectureOverview}</p>}
                {project.architectureDiagram && project.architectureDiagram.length > 0 && (
                  <div className="arch-diagram" role="img" aria-label={`${project.title} pipeline stages`}>
                    {project.architectureDiagram.map((step) => (
                      <div key={step.stage} className="arch-step">
                        {step.tag && <span className="arch-step-tag">{step.tag}</span>}
                        <span className="arch-step-stage">{step.stage}</span>
                        <span className="arch-step-detail">{step.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {project.verifiedOutcomes && project.verifiedOutcomes.length > 0 && (
              <section id="results" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('results')}</span> Verified outcomes
                </h2>
                <div className="table-wrap">
                  <table className="data-table">
                    <caption>Published or repository-verified metrics</caption>
                    <thead>
                      <tr>
                        <th scope="col">Metric</th>
                        <th scope="col">Value</th>
                        <th scope="col">Context</th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.verifiedOutcomes.map((m) => (
                        <tr key={m.label}>
                          <td>{m.label}</td>
                          <td style={{ fontFamily: 'var(--font-mono)' }}>{m.value}</td>
                          <td>{m.context ?? '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {project.comparisonTable && (
              <section id="comparison" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('comparison')}</span> Model comparison
                </h2>
                <div className="table-wrap">
                  <table className="data-table">
                    <caption>{project.comparisonTable.caption}</caption>
                    <thead>
                      <tr>
                        <th scope="col">System</th>
                        {project.comparisonTable.headers.slice(1).map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.comparisonTable.rows.map((row) => (
                        <tr key={row.label} className={row.highlight ? 'is-highlight' : undefined}>
                          <td>{row.label}</td>
                          {row.values.map((val, idx) => (
                            <td key={`${row.label}-${idx}`}>{val}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {project.comparisonTable.note && (
                  <p className="table-note">{project.comparisonTable.note}</p>
                )}
              </section>
            )}

            {project.individualContribution && (
              <section id="contribution" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('contribution')}</span> Individual contribution
                </h2>
                <p>{project.individualContribution}</p>
              </section>
            )}

            {project.limitations && project.limitations.length > 0 && (
              <section id="limitations" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('limitations')}</span> Limitations &amp; scope
                </h2>
                <ul>
                  {project.limitations.map((lim) => (
                    <li key={lim}>{lim}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.reproducibility && (
              <section id="reproducibility" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('reproducibility')}</span> Reproducibility
                </h2>
                <p>{project.reproducibility}</p>
              </section>
            )}

            {(project.links.length > 0 || relatedNotes.length > 0) && (
              <section id="artifacts" className="case-section">
                <h2>
                  <span className="case-section-num">{numFor('artifacts')}</span> Source code &amp; notes
                </h2>
                {project.links.length > 0 && (
                  <ul>
                    {project.links.map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          className="inline-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>{' '}
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--muted)' }}>
                          ({link.url})
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {relatedNotes.length > 0 && (
                  <>
                    <p className="drawer-label" style={{ marginTop: '1.25rem' }}>
                      Related Technical Notes
                    </p>
                    <ul>
                      {relatedNotes.map((note) => (
                        <li key={note.id}>
                          <a
                            href={`/notes/${note.slug}`}
                            className="inline-link"
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/notes/${note.slug}`);
                            }}
                          >
                            {note.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            )}
          </div>
        </div>

        <nav className="pager" aria-label="Project navigation">
          <div>
            {prev && (
              <a
                href={`/projects/${prev.slug}`}
                className="pager-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/projects/${prev.slug}`);
                }}
              >
                <span className="pager-label">← Previous project</span>
                <span className="pager-title">{prev.title}</span>
              </a>
            )}
          </div>
          <div>
            {next && (
              <a
                href={`/projects/${next.slug}`}
                className="pager-link pager-link--next"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/projects/${next.slug}`);
                }}
              >
                <span className="pager-label">Next project →</span>
                <span className="pager-title">{next.title}</span>
              </a>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
};
