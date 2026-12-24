export type ProjectCategory =
  | 'Machine Learning'
  | 'Healthcare AI'
  | 'Computer Vision'
  | 'Data Engineering'
  | 'Embedded Systems'
  | 'Research'
  | 'Web & Mobile';

export type ProjectStatus =
  | 'Published'
  | 'Preprint'
  | 'Under review'
  | 'Completed'
  | 'Active'
  | 'Simulation'
  | 'Prototype';

export type VerificationStatus = 'verified-public' | 'user-reported' | 'partial';

export type LinkKind = 'github' | 'demo' | 'paper' | 'dataset' | 'preprint' | 'external';

export interface ProjectLink {
  label: string;
  url: string;
  kind: LinkKind;
}

export interface Dataset {
  name: string;
  source?: string;
  scale?: string;
  license?: string;
  url?: string;
  notes?: string;
}

export interface ResearchMetric {
  label: string;
  value: string;
  context?: string;
}

export interface Reference {
  citation: string;
  url?: string;
  doi?: string;
}

export interface ArchitectureStep {
  stage: string;
  detail: string;
  tag?: string;
}

export interface ComparisonRow {
  label: string;
  values: string[];
  highlight?: boolean;
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: ComparisonRow[];
  note?: string;
}

export interface Project {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle?: string;
  domain: string;
  categories: ProjectCategory[];
  year: number;
  status: ProjectStatus;
  verificationStatus: VerificationStatus;
  summary: string;
  technology: string[];
  objective?: string;
  problemStatement?: string;
  motivation?: string;
  background?: string;
  approach?: string;
  methodology?: string[];
  datasets?: Dataset[];
  architectureOverview?: string;
  architectureDiagram?: ArchitectureStep[];
  implementation?: string[];
  experimentalSetup?: string[];
  evaluationMetrics?: string[];
  verifiedOutcomes?: ResearchMetric[];
  comparisonTable?: ComparisonTable;
  individualContribution?: string;
  limitations?: string[];
  reproducibility?: string;
  futureWork?: string[];
  references?: Reference[];
  links: ProjectLink[];
  doi?: string;
  relatedNoteSlugs?: string[];
  /** Internal provenance note; never rendered on public UI */
  _evidence?: string;
}

export type PublicationStatus =
  | 'Published'
  | 'Accepted'
  | 'Presented'
  | 'Under review'
  | 'Preprint'
  | 'In preparation';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  highlightAuthor: string;
  venue: string;
  venueDetail?: string;
  year: number;
  publishedDate?: string;
  status: PublicationStatus;
  abstract?: string;
  methodology?: string;
  keyFindings?: string[];
  doi?: string;
  url?: string;
  ieeeUrl?: string;
  zenodoUrl?: string;
  figshareUrl?: string;
  codeUrl?: string;
  pdfUrl?: string;
  license?: string;
  manuscriptId?: string;
  bibtex: string;
  relatedProjectSlug?: string;
  _evidence?: string;
}

export interface ResearchArtifact {
  id: string;
  title: string;
  type: 'Dataset' | 'Code Release' | 'Notebook & Figures' | 'Reproducibility Package';
  year: number;
  releasedDate?: string;
  version?: string;
  description: string;
  doi?: string;
  url: string;
  license?: string;
  sizeNote?: string;
  relatedPublicationId?: string;
  _evidence?: string;
}

export interface Profile {
  name: string;
  headlineLines: [string, string];
  role: string;
  institution: string;
  campus: string;
  location: string;
  cgpa: string;
  cgpaScale: string;
  expectedGraduation: number;
  email: string;
  githubUrl: string;
  intro: string;
  bio: string[];
  researchInterests: string[];
  /** Only set once a verified PDF exists in public/documents/ */
  resumeUrl?: string;
  resumeLabel?: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  verified: boolean;
}

export interface Education {
  id: string;
  institution: string;
  school?: string;
  location: string;
  programLabel: string;
  period: string;
  cgpa?: string;
  details: string[];
  _evidence?: string;
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  type: 'Research' | 'Hackathon' | 'Internship' | 'Academic';
  period: string;
  location?: string;
  description: string;
  contributions: string[];
  url?: string;
  verificationStatus: VerificationStatus;
  _evidence?: string;
}

export interface NoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    language: string;
    caption?: string;
    snippet: string;
  };
}

export interface TechnicalNote {
  id: string;
  slug: string;
  index: string;
  title: string;
  summary: string;
  category:
    | 'Signal Processing'
    | 'Machine Learning'
    | 'Evaluation'
    | 'Remote Sensing'
    | 'Hardware & RF'
    | 'Embedded Systems';
  readingTime: string;
  publishedDate?: string;
  sections: NoteSection[];
  references: Reference[];
  relatedProjectSlugs: string[];
}
