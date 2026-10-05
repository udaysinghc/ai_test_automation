import { Browser, BrowserContext, Page, chromium } from 'playwright';

export class BrowserManager {
  private static browser: Browser;
  private static context: BrowserContext;
  private static page: Page;

  static async launchBrowser(): Promise<void> {
    const headless = process.env.HEADLESS === 'true';

    this.browser = await chromium.launch({
      headless: headless,
      args: ['--start-maximized', '--no-sandbox', '--disable-setuid-sandbox']
    });
    this.context = await this.browser.newContext({
      viewport: null
    });
    this.page = await this.context.newPage();
  }

  static async closeBrowser(): Promise<void> {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }

  static getPage(): Page {
    return this.page;
  }

  static getBrowser(): Browser {
    return this.browser;
  }

  static getContext(): BrowserContext {
    return this.context;
  }
}
