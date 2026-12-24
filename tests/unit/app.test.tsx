import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { projects } from '../../src/data/projects';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
    configurable: true,
  });
  window.scrollTo = vi.fn();
});

describe('Portfolio App', () => {
  it('renders homepage hero, metrics, projects, publications, and contact without Resume link', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Machine learning/i);
    expect(screen.getByText('8.15 / 10')).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`Showing ${projects.length} of ${projects.length}`))).toBeInTheDocument();
    const pubSection = screen.getByRole('region', { name: /Papers & manuscripts/i });
    expect(within(pubSection).getByText('Published')).toBeInTheDocument();
    expect(within(pubSection).getByText('Preprint')).toBeInTheDocument();
    expect(within(pubSection).getByText('Under review')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^Resume$/i })).not.toBeInTheDocument();
  });

  it('filters projects by category and resets to All', async () => {
    const user = userEvent.setup();
    render(<App />);

    const filterGroup = screen.getByRole('group', { name: /Filter projects by domain/i });
    const embeddedBtn = within(filterGroup).getByRole('button', { name: 'Embedded Systems' });
    await user.click(embeddedBtn);

    expect(embeddedBtn).toHaveAttribute('aria-pressed', 'true');
    const embeddedCount = projects.filter((p) => p.categories.includes('Embedded Systems')).length;
    expect(screen.getByText(`Showing ${embeddedCount} of ${projects.length}`)).toBeInTheDocument();

    await user.click(within(filterGroup).getByRole('button', { name: 'All' }));
    expect(screen.getByText(`Showing ${projects.length} of ${projects.length}`)).toBeInTheDocument();
  });

  it('expands and collapses a project drawer and shows case study link', async () => {
    const user = userEvent.setup();
    render(<App />);

    const rowBtn = screen.getByRole('button', { name: /GroundSense/i });
    expect(rowBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(rowBtn);
    expect(rowBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: /GroundSense details/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Read case study/i })).toHaveAttribute(
      'href',
      '/projects/groundsense',
    );

    await user.click(rowBtn);
    expect(rowBtn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('region', { name: /GroundSense details/i })).not.toBeInTheDocument();
  });

  it('copies email and BibTeX citation with accessible feedback', async () => {
    const user = userEvent.setup();
    render(<App />);

    const copyEmailBtn = screen.getByRole('button', { name: /Copy email address/i });
    await user.click(copyEmailBtn);
    expect(copyEmailBtn).toHaveTextContent(/Copied/i);

    const copyBibBtn = screen.getByRole('button', {
      name: /Copy BibTeX citation for Fingerprint–Descriptor Fusion/i,
    });
    await user.click(copyBibBtn);
    expect(copyBibBtn).toHaveTextContent(/Copied BibTeX/i);
  });

  it('renders project detail route, research route, note route, and 404 route', () => {
    window.history.replaceState({}, '', '/projects/ecg-uncertainty-dataset-shift');
    const { unmount } = render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'ECG Uncertainty Under Dataset Shift',
    );
    unmount();

    window.history.replaceState({}, '', '/research');
    const res = render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Publications & artifacts/i);
    res.unmount();

    window.history.replaceState({}, '', '/notes/patient-independent-ecg-evaluation');
    const note = render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Evaluating Biomedical Models Without Patient Leakage/i,
    );
    note.unmount();

    window.history.replaceState({}, '', '/does-not-exist');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Page not found/i);
  });
});
