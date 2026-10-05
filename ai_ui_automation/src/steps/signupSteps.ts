import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { BrowserManager } from '../utils/browserManager';
import { SignupPage } from '../pages/signupPage';
import { config } from '../config/environment';
import fs from 'fs';
import path from 'path';



setDefaultTimeout(240000);

let signupPage: SignupPage;
const counterFile = path.join(__dirname, 'counter.txt');

Given('I am on the signup page', async function () {
  const page = BrowserManager.getPage();
  signupPage = new SignupPage(page);
  await signupPage.navigateTo(config.baseUrl);
  await signupPage.clickSignupLink();
});

