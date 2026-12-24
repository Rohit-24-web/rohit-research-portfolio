import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const screenshotDir = path.resolve(process.cwd(), '.screenshots');

test.describe('Portfolio E2E, Accessibility & Responsive Verification', () => {
  test.beforeAll(() => {
    fs.mkdirSync(screenshotDir, { recursive: true });
  });

  test('homepage renders cleanly, passes axe AA, and captures desktop screenshots', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    // Screenshot: Desktop homepage above fold
    await page.screenshot({ path: path.join(screenshotDir, 'home-desktop.png'), fullPage: false });

    // Screenshot: Project index section
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(screenshotDir, 'project-index.png'), fullPage: false });

    // Expand GroundSense drawer and capture screenshot
    await page.getByRole('button', { name: /GroundSense/i }).click();
    await expect(page.getByRole('region', { name: /GroundSense details/i })).toBeVisible();
    await page.screenshot({ path: path.join(screenshotDir, 'drawer-expanded.png'), fullPage: false });

    // Contact section screenshot
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await expect(page.locator('.desktop-nav a[href="/#contact"]')).toHaveClass(/nav-link--active/);
    await page.screenshot({ path: path.join(screenshotDir, 'contact.png'), fullPage: false });

    // Axe accessibility audit
    await page.evaluate(() => window.scrollTo(0, 0));
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(axe.violations, JSON.stringify(axe.violations, null, 2)).toEqual([]);

    expect(errors).toEqual([]);
  });

  test('project detail, research page, note page, and 404 routes work on direct load', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.goto('/projects/ecg-uncertainty-dataset-shift');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('ECG Uncertainty Under Dataset Shift');
    await page.screenshot({ path: path.join(screenshotDir, 'project-detail.png'), fullPage: false });

    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('ECG Uncertainty Under Dataset Shift');

    await page.goto('/research');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Publications & artifacts');
    await page.screenshot({ path: path.join(screenshotDir, 'research-page.png'), fullPage: false });

    await page.goto('/notes/patient-independent-ecg-evaluation');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Evaluating Biomedical Models Without Patient Leakage',
    );

    await page.goto('/invalid-route-check');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Page not found');
  });

  test('responsive overflow check across all required viewports + mobile menu & screenshot', async ({ page }) => {
    const viewports = [
      { width: 320, height: 640 },
      { width: 375, height: 812 },
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1280, height: 800 },
      { width: 1440, height: 900 },
      { width: 1920, height: 1080 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.goto('/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `Horizontal overflow detected at ${vp.width}x${vp.height}`).toBe(false);

      if (vp.width === 390) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: path.join(screenshotDir, 'home-mobile-390.png'), fullPage: false });

        // Test mobile nav toggle
        const menuBtn = page.getByRole('button', { name: /Open navigation menu/i });
        await menuBtn.click();
        const mobileNav = page.locator('#mobile-navigation');
        await expect(mobileNav).toHaveClass(/mobile-nav--open/);
        await page.keyboard.press('Escape');
        await expect(mobileNav).not.toHaveClass(/mobile-nav--open/);
        await expect(mobileNav).toHaveAttribute('aria-hidden', 'true');
      }
    }
  });
});
