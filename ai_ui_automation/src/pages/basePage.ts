import { Page } from 'playwright';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // async navigateTo(url: string): Promise<void> {
  //   await this.page.goto(url);
  // }
  async navigateTo(url: string) {
  await this.page.goto(url);
}

  async click(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  async clickFirst(selector: string): Promise<void> {
    await this.page.locator(selector).first().click();
  }

  async fill(selector: string, text: string): Promise<void> {
    await this.page.fill(selector, text);
  }

  async getText(selector: string): Promise<string> {
    return await this.page.textContent(selector) || '';
  }

  async waitForSelector(selector: string, timeout: number = 30000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }

  async isVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  async screenshot(path: string): Promise<void> {
    await this.page.screenshot({ path });
  }
}