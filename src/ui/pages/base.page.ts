import { Page } from '@playwright/test';

/**
 * Shared base for all page objects. Keeps a single `Page` reference.
 */
export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a path relative to Playwright `baseURL`.
   * @param path - Path starting with `/` or empty for `/`.
   */
  gotoPath = async (path: string = '/'): Promise<void> => {
    await this.page.goto(path);
  };
}
