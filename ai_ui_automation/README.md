# AI UI Automation Framework

UI test automation built with **TypeScript + Cucumber + Playwright**.
Tests can run **locally** or on **GitHub Actions**, where you choose the environment, browser and tag from dropdowns.

---

## Contents

1. [Requirements](#1-requirements)
2. [Installation](#2-installation)
3. [Run tests locally](#3-run-tests-locally)
4. [Run tests on GitHub Actions](#4-run-tests-on-github-actions)
5. [Reports](#5-reports)
6. [Project structure](#6-project-structure)
7. [Writing new tests](#7-writing-new-tests)
8. [Adding a new tag, environment or browser](#8-adding-a-new-tag-environment-or-browser)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Requirements

| Tool    | Version                                      |
| ------- | -------------------------------------------- |
| Node.js | **22 or 24** (required by Cucumber 13) |
| npm     | comes with Node.js                           |
| Git     | any recent version                           |

Check your Node version:

```bash
node -v
```

---

## 2. Installation

```bash
cd ai_ui_automation
npm install
npm install playwright@latest @playwright/test@latest
npx playwright install
```

`npx playwright install` downloads Chromium, Firefox and WebKit.
To run on Microsoft Edge or Google Chrome locally, they must be installed on your machine (or run `npx playwright install msedge` / `npx playwright install chrome`).

---

## 3. Run tests locally

All settings are passed as environment variables using `cross-env`.

| Variable     | Values                                                        | Default      |
| ------------ | ------------------------------------------------------------- | ------------ |
| `ENV`      | `dev`, `qa`, `prod`                                     | `prod`     |
| `BROWSER`  | `chromium`, `firefox`, `webkit`, `msedge`, `chrome` | `chromium` |
| `HEADLESS` | `true` (no window), `false` (browser window opens)        | `false`    |

### Examples

Run **all** scenarios on dev:

```bash
npx cross-env ENV=dev cucumber-js
```

Run only the **@login** tag:

```bash
npx cross-env ENV=dev cucumber-js --tags "@login"
```

Run on **Edge**:

```bash
npx cross-env ENV=dev BROWSER=msedge cucumber-js --tags "@login"
```

Run on **Firefox** in headless mode:

```bash
npx cross-env ENV=qa BROWSER=firefox HEADLESS=true cucumber-js
```

Combine tags:

```bash
npx cross-env ENV=dev cucumber-js --tags "@login or @signup"
npx cross-env ENV=dev cucumber-js --tags "@login and not @wip"
```

### npm shortcuts

| Command                   | What it does                     |
| ------------------------- | -------------------------------- |
| `npm test`              | Clean reports, run all scenarios |
| `npm run test:dev`      | Run all scenarios on dev         |
| `npm run test:qa`       | Run all scenarios on qa          |
| `npm run test:prod`     | Run all scenarios on prod        |
| `npm run test:parallel` | Run with 2 parallel workers      |
| `npm run report`        | Generate the HTML reports        |
| `npm run clean`         | Delete the`reports` folder     |

---

## 4. Run tests on GitHub Actions

The workflow file is at the **repository root**:

```
ert-test-automation/.github/workflows/ui-tests.yml
```

### How to start a run

1. Open the repository on GitHub.
2. Click the **Actions** tab.
3. Select **UI Automation Tests** on the left.
4. Click **Run workflow** (right side).
5. Choose the options and click the green **Run workflow** button.

| Option                | Choices                                           | Meaning                                              |
| --------------------- | ------------------------------------------------- | ---------------------------------------------------- |
| **Environment** | `dev`, `qa`, `prod`                         | Which site URL to test                               |
| **Browser**     | `chromium`, `firefox`, `webkit`, `msedge` | Which browser to run in                              |
| **Tags**        | `all`, `@login`, `@signup`                  | `all` runs every scenario, otherwise only that tag |

The run appears in the list with a title like:

```
AI UI Automation - dev / msedge / @login
```

### What the workflow does

1. Checks out the code
2. Installs Node.js 22 and project dependencies (`npm ci`)
3. Installs the selected Playwright browser
4. Runs the tests (always headless on GitHub)
5. Generates the Cucumber HTML reports, **even if tests fail**
6. Shows a pass/fail table on the run's **Summary** page
7. Uploads the reports and screenshots as downloadable **Artifacts**

The same command runs as locally. For example, choosing `dev` + `@login` runs:

```bash
npx cross-env ENV=dev cucumber-js --tags "@login"
```

---

## 5. Reports

After every run these files are created in `reports/`:

| File                        | Description                                     |
| --------------------------- | ----------------------------------------------- |
| `cucumber-report.html`    | Single-page HTML report                         |
| `multi-report/index.html` | Dashboard report (charts, browser, environment) |
| `cucumber-report.json`    | Raw JSON results                                |
| `cucumber-report.xml`     | JUnit XML results                               |
| `screenshots/`            | Screenshot of each**failed** scenario     |

**Locally:** run `npm run report` after the tests, then open `reports/multi-report/index.html` in your browser.

**On GitHub:** open the finished run, scroll down to **Artifacts** and download:

| Artifact                            | Contains                                        |
| ----------------------------------- | ----------------------------------------------- |
| `cucumber-report-<env>-<browser>` | The two HTML reports                            |
| `all-reports-<env>-<browser>`     | Everything in`reports/` including screenshots |

Unzip it and open `multi-report/index.html`.
Artifacts are kept for **14 days**.

---

## 6. Project structure

```
ert-test-automation/
├── .github/
│   └── workflows/
│       └── ui-tests.yml          # GitHub Actions workflow
└── ai_ui_automation/
    ├── features/                 # Cucumber .feature files (scenarios + tags)
    ├── src/
    │   ├── config/
    │   │   └── environment.ts    # URLs for dev / qa / prod
    │   ├── hooks/
    │   │   └── hooks.ts          # Open/close browser, screenshot on failure
    │   ├── pages/                # Page Object classes
    │   ├── steps/                # Step definitions
    │   ├── testData/             # Test files (images, etc.)
    │   └── utils/
    │       ├── browserManager.ts # Launches the browser chosen by BROWSER
    │       └── reporter.cjs      # Builds the HTML reports
    ├── reports/                  # Generated reports (git-ignored)
    ├── cucumber.cjs              # Cucumber configuration
    ├── package.json
    └── tsconfig.json
```

---

## 7. Writing new tests

1. **Feature file:** add a scenario in `features/` and give it a tag:

   ```gherkin
   @checkout
   Scenario: User can place an order
     Given I am on the login page
     When I add a product to the cart
     Then I should see the order confirmation
   ```
2. **Page object:** add locators and actions in `src/pages/` (extend `BasePage`).
3. **Steps:** add the step definitions in `src/steps/`.
4. Run it locally:

   ```bash
   npx cross-env ENV=dev cucumber-js --tags "@checkout"
   ```

---

## 8. Adding a new tag, environment or browser

### New tag in the GitHub dropdown

In `.github/workflows/ui-tests.yml`, add it under `tags` → `options`:

```yaml
      tags:
        options:
          - all
          - '@login'
          - '@signup'
          - '@checkout'     # new
```

### New environment

1. Add the URLs in `src/config/environment.ts`:

   ```ts
   staging: {
     baseUrl: 'https://staging.example.com',
     apiUrl: 'https://api.staging.example.com'
   }
   ```
2. Add `- staging` under `environment` → `options` in `ui-tests.yml`.

### New browser

`browserManager.ts` already supports `chromium`, `firefox`, `webkit`, `msedge` and `chrome`.
To show `chrome` in the GitHub dropdown, add `- chrome` under `browser` → `options` in `ui-tests.yml`.

---

## 9. Troubleshooting

| Problem                                                  | Fix                                                                                                            |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `Executable doesn't exist` / browser not found         | Run`npx playwright install` (or `npx playwright install msedge`)                                           |
| Cucumber error about Node version                        | Install Node.js 22 or 24                                                                                       |
| Workflow not visible in the Actions tab                  | `ui-tests.yml` must be in `.github/workflows/` at the **repo root** and pushed to the default branch |
| `.github` folder not visible on Windows                | File Explorer →**View → Show → Hidden items**                                                         |
| Report shows a**?** instead of a browser icon            | Make sure the updated`src/utils/reporter.cjs` is used                                                        |
| Test passes locally but fails on GitHub                  | GitHub runs headless. Try locally with`HEADLESS=true`, and check the screenshot in the artifacts             |
| `ExperimentalWarning: glob is an experimental feature` | Harmless Node warning, can be ignored                                                                          |

---

## Security note

Do not commit real passwords in `.feature` files. Store them as GitHub secrets
(**Settings → Secrets and variables → Actions**) and read them in the steps with `process.env`.
