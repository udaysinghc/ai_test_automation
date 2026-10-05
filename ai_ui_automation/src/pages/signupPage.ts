import { BasePage } from './basePage';
import { Page } from 'playwright';

export class SignupPage extends BasePage {


  constructor(public page: Page) {
    super(page);
  }

  async clickSignupLink() {
    await this.page.locator("a[href*='signup']").click();
    
  }

}