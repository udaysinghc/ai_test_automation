import { Browser, BrowserContext, Page, chromium, firefox, webkit } from 'playwright';

export class BrowserManager {
  private static browser: Browser;
  private static context: BrowserContext;
  private static page: Page;

  static async launchBrowser(): Promise<void> {
    const headless = process.env.HEADLESS === 'true';
    const browserName = (process.env.BROWSER || 'chromium').toLowerCase();
    const chromiumArgs = ['--start-maximized', '--no-sandbox', '--disable-setuid-sandbox'];

    if (browserName === 'firefox') {
      this.browser = await firefox.launch({ headless });
    } else if (browserName === 'webkit') {
      this.browser = await webkit.launch({ headless });
    } else if (browserName === 'msedge' || browserName === 'chrome') {
      this.browser = await chromium.launch({ headless, channel: browserName, args: chromiumArgs });
    } else {
      this.browser = await chromium.launch({ headless, args: chromiumArgs });
    }

    const isChromium = !['firefox', 'webkit'].includes(browserName);
    this.context = await this.browser.newContext({
      viewport: isChromium && !headless ? null : { width: 1920, height: 1080 }
    });
    this.page = await this.context.newPage();
    console.log(`Browser: ${browserName} | Headless: ${headless}`);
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
