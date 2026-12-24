import { projects } from '../data/projects';
import { publications, researchArtifacts } from '../data/publications';
import { profile } from '../data/profile';
import type { Project, ProjectCategory } from '../types/portfolio';

export interface DerivedMetric {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export function computeResearchMetrics(): DerivedMetric[] {
  const verifiedProjectCount = projects.filter((p) => p.verificationStatus === 'verified-public').length;
  const publishedCount = publications.filter((p) => p.status === 'Published').length;
  const preprintCount = publications.filter((p) => p.status === 'Preprint').length;
  const underReviewCount = publications.filter((p) => p.status === 'Under review').length;
  const artifactCount = researchArtifacts.length;

  const pubSublabelParts: string[] = [];
  if (preprintCount > 0) pubSublabelParts.push(`${preprintCount} preprint`);
  if (underReviewCount > 0) pubSublabelParts.push(`${underReviewCount} in review`);

  return [
    {
      id: 'cgpa',
      value: `${profile.cgpa} / ${profile.cgpaScale}`,
      label: 'CGPA',
      sublabel: `Expected ${profile.expectedGraduation}`,
    },
    {
      id: 'projects',
      value: `${projects.length}`,
      label: 'Indexed Projects',
      sublabel: `${verifiedProjectCount} with public source / DOI`,
    },
    {
      id: 'publications',
      value: `${publishedCount}`,
      label: publishedCount === 1 ? 'Peer-Reviewed Paper' : 'Peer-Reviewed Papers',
      sublabel: pubSublabelParts.length > 0 ? `+ ${pubSublabelParts.join(' · ')}` : 'Verified publication record',
    },
    {
      id: 'artifacts',
      value: `${artifactCount}`,
      label: artifactCount === 1 ? 'Research Artifact' : 'Research Artifacts',
      sublabel: 'Public dataset & notebooks',
    },
  ];
}

export function filterProjects(list: Project[], category: 'All' | ProjectCategory): Project[] {
  if (category === 'All') return list;
  return list.filter((p) => p.categories.includes(category));
}

export function isValidExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function findDuplicateSlugs<T extends { slug: string }>(items: T[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const item of items) {
    if (seen.has(item.slug)) duplicates.add(item.slug);
    seen.add(item.slug);
  }
  return Array.from(duplicates);
}

export function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}
