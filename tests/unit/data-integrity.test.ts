import { describe, expect, it } from 'vitest';
import { projects } from '../../src/data/projects';
import { publications, researchArtifacts } from '../../src/data/publications';
import { technicalNotes } from '../../src/data/notes';
import { profile } from '../../src/data/profile';
import {
  computeResearchMetrics,
  filterProjects,
  findDuplicateSlugs,
  isValidExternalUrl,
} from '../../src/utils/metrics';

describe('Portfolio data integrity', () => {
  it('contains all 8 required projects', () => {
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toContain('groundsense');
    expect(slugs).toContain('ai-resume-gap-analyzer');
    expect(slugs).toContain('eeg-adhd-classifier');
    expect(slugs).toContain('memristor-neuromorphic-fes');
    expect(slugs).toContain('gsm-900-spectrum-analysis');
    expect(slugs).toContain('dual-axis-solar-tracker');
    expect(slugs).toContain('insuchain-ai');
    expect(slugs).toContain('smart-nutri-tracker');
  });

  it('has zero duplicate project or note slugs', () => {
    expect(findDuplicateSlugs(projects)).toEqual([]);
    expect(findDuplicateSlugs(technicalNotes)).toEqual([]);
  });

  it('only uses valid http/https external URLs across projects, publications, and artifacts', () => {
    for (const p of projects) {
      for (const link of p.links) {
        expect(isValidExternalUrl(link.url), `${p.slug}: ${link.url}`).toBe(true);
      }
      for (const ds of p.datasets ?? []) {
        if (ds.url) expect(isValidExternalUrl(ds.url), `${p.slug}: ${ds.url}`).toBe(true);
      }
    }
    for (const pub of publications) {
      if (pub.url) expect(isValidExternalUrl(pub.url), pub.id).toBe(true);
      if (pub.figshareUrl) expect(isValidExternalUrl(pub.figshareUrl), pub.id).toBe(true);
      if (pub.codeUrl) expect(isValidExternalUrl(pub.codeUrl), pub.id).toBe(true);
    }
    for (const art of researchArtifacts) {
      expect(isValidExternalUrl(art.url), art.id).toBe(true);
    }
  });

  it('does not expose TODO, Lorem Ipsum, confidential manuscript IDs, or audit filenames in public fields', () => {
    const serialized = JSON.stringify({ projects, publications, researchArtifacts, technicalNotes });
    expect(serialized).not.toMatch(/\bLorem ipsum\b/i);
    expect(serialized).not.toMatch(/\bTODO\b/);
    expect(serialized).not.toMatch(/Passionate developer/i);
    expect(serialized).not.toMatch(/Welcome to my portfolio/i);
    expect(serialized).not.toMatch(/make-4730214/i);
    expect(serialized).not.toMatch(/R1-2026/i);
    expect(serialized).not.toMatch(/major revision/i);
    expect(serialized).not.toMatch(/CONTENT_AUDIT/i);
  });

  it('keeps Resume hidden when resumeUrl is undefined', () => {
    expect(profile.resumeUrl).toBeUndefined();
  });

  it('computes research metrics dynamically from structured data', () => {
    const metrics = computeResearchMetrics();
    const projectMetric = metrics.find((m) => m.id === 'projects');
    const pubMetric = metrics.find((m) => m.id === 'publications');
    const artifactMetric = metrics.find((m) => m.id === 'artifacts');

    expect(projectMetric?.value).toBe(String(projects.length));
    expect(pubMetric?.value).toBe(
      String(publications.filter((p) => p.status === 'Published').length),
    );
    expect(artifactMetric?.value).toBe(String(researchArtifacts.length));
  });

  it('filters projects accurately across multi-category entries', () => {
    const healthcare = filterProjects(projects, 'Healthcare AI');
    expect(healthcare.length).toBeGreaterThan(0);
    expect(healthcare.every((p) => p.categories.includes('Healthcare AI'))).toBe(true);
    expect(filterProjects(projects, 'All').length).toBe(projects.length);
  });

  it('keeps ECG manuscript under review rather than marked published', () => {
    const ecg = publications.find((p) => p.id === 'ecg-make-under-review-2026');
    expect(ecg?.status).toBe('Under review');
    const bbb = publications.find((p) => p.id === 'bbb-biomedinformatics-2026');
    expect(bbb?.status).toBe('Published');
    const gs = publications.find((p) => p.id === 'groundsense-preprint-2026');
    expect(gs?.status).toBe('Preprint');
  });
});
