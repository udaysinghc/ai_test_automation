import { Before, After, BeforeAll, AfterAll, Status, ITestCaseHookParameter } from '@cucumber/cucumber';
import { BrowserManager } from '../utils/browserManager';

BeforeAll(async function () {
  console.log('Starting test suite...');
});

Before(async function () {
  await BrowserManager.launchBrowser();
});

After(async function (this: any, { result, pickle }: ITestCaseHookParameter) {
  if (result?.status === Status.FAILED) {
    const screenshot = await BrowserManager.getPage().screenshot({
      path: `reports/screenshots/${pickle.name}-${Date.now()}.png`
    });
    this.attach(screenshot, 'image/png');
  }
  await BrowserManager.closeBrowser();
});

AfterAll(async function () {
  console.log('Test suite completed.');
});
