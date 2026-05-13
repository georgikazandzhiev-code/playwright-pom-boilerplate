import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Playwright marketing landing page (demo target). Locators first, then methods.
 */
export class HomePage extends BasePage {
  // ── Locators (top) ──
  get getStartedLink(): Locator {
    return this.page.getByRole('link', { name: 'Get started' }).first();
  }

  // ── Methods (below) ──
  /**
   * Open the app root using configured baseURL.
   */
  open = async (): Promise<void> => {
    await this.gotoPath('/');
  };

  /**
   * Assert default marketing home: browser title and primary Get started entry point.
   * @param titleSubstring - Case-insensitive substring matched against `document.title`.
   */
  assertMarketingHomeLoaded = async (titleSubstring: string): Promise<void> => {
    await expect(this.page).toHaveTitle(new RegExp(titleSubstring, 'i'));
    await expect(this.getStartedLink).toBeVisible();
  };
}
