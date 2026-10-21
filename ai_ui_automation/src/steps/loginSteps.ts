import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { BrowserManager } from '../utils/browserManager';
import { LoginPage } from '../pages/loginPage';
import { config } from '../config/environment';

setDefaultTimeout(60000);

let loginPage: LoginPage;

Given('I am on the login page', async function () {
  const page = BrowserManager.getPage();
  loginPage = new LoginPage(page);
  await loginPage.navigateTo(config.baseUrl);
});




When('I login with username {string} and password {string}', async function (username: string, password: string) {
  // const email: string = "test@gmail.com "; // String variable
  await loginPage.login(username, password);
  await loginPage.page.waitForTimeout(2000);

});

Then ('I should see  chat iput  search box', async function () {
await loginPage.searchbot();

});

Then('I can search the bot', async function() {
  await loginPage.checkInboxprompt();
  await loginPage.apicalltrue();
  await loginPage.sendCapturedResponse();
})

Then('I can search the bot nee e check {string}', async function(){
  // Write code here that turns the phrase above into concrete actions
})





