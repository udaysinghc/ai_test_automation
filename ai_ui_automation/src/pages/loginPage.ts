import { BasePage } from './basePage';
import { Page } from 'playwright';

export class LoginPage extends BasePage {
  private selectors = {
    loginButton: '[type="submit"]',
    errorMessage: '.error-message'
  };

  constructor(public page: Page) {
    super(page);
  }

  async enterUsername(username: string) {
    const emailInput = this.page
      .locator("//input[@id='preferred_username' or contains(@placeholder,'Email')]");
    await emailInput.waitFor({ state: 'visible', timeout: 8000 });
    await emailInput.fill(username);

    // await this.fill(this.selectors.usernameInput, username);
  }

  async enterPassword(password: string) {
    const passwordfiled = this.page
      .locator('//input[@id="password" or contains(@placeholder, "Password")]');
    await passwordfiled.fill(password);
  }

  async clickLoginButton() {
    await this.click(this.selectors.loginButton);
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.page.waitForTimeout(5000);
    await this.clickLoginButton();

    // const userIcon = this.page.locator('[type="button"]');
    // await userIcon.waitFor({ state: 'visible' });
    // await userIcon.click();
    // await this.page.waitForTimeout(5000);

  }

  async checkInboxprompt() {
    const chatboxIput = this.page.locator('textarea[placeholder*="Describe what you want to get done, be pretty detailed"]');
    await chatboxIput.waitFor({ state: 'visible', timeout: 30000, });
    chatboxIput.fill("hi");
    await this.page.locator('[data-id="send"]').click();


  }

  async apicalltrue() {
    const response = await this.page.waitForResponse(
      response =>
        response.url() ===
        'https://staging-apps.abacus.ai/api/_chatLLMSendMessageSSE' &&
        response.status() === 200,
      { timeout: 50000 }
    );

    console.log('✅ SSE API called:', response.url());

    try {
      const body = await response.text();

      console.log('SSE Response Body:');
      console.log(body);

      if (
        body.includes('"success":true') &&
        body.includes('"end":true')
      ) {
        console.log(
          '✅ Received final SSE event: {"end":true,"success":true}'
        );
        return true;
      }
    } catch (error) {
      console.log('Unable to read SSE response body:', error);
    }

    return false;
  }

async sendCapturedResponse() {
  const capturedResponse = await this.apicalltrue();

  const apiResponse = await fetch(
    'https://staging-apps.abacus.ai/api/_chatLLMSendMessageSSE',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: capturedResponse,
      }),
    }
  );

  console.log('Second API Status:', apiResponse.status);

  return apiResponse;
}

async searchbot() {
const isSearchBoxVisible =  this.page.locator('[placeholder*="Describe what you want to get done"]');
await isSearchBoxVisible.waitFor({ state: 'visible', timeout: 30000, });
await isSearchBoxVisible.fill("hi");
const sendButton =  this.page.locator('[data-id="sendt"]');
await sendButton.click();
}

}
