# UI Automation Framework

TypeScript + Cucumber + Playwright automation framework

## Installation

```bash
npm install
```

## Running By tag name

npx cross-env ENV=dev cucumber-js --tags "@signup"

## Install Playwright browsers:

```bash
npx playwright install
```

3. Install Cucumber

```bash
   npm install @cucumber/cucumber@latest 
   npm install --save-dev multiple-cucumber-html-reporter
```

## Running Tests

```bash
npm test
npm run test:parallel
```

## Project Structure

```
├── features/           # Cucumber feature files
├── src/
│   ├── pages/         # Page Object Model classes
│   ├── steps/         # Step definitions
│   ├── hooks/         # Cucumber hooks
│   └── utils/         # Utility classes
├── reports/           # Test reports and screenshots
└── cucumber.js        # Cucumber configuration
```

## Writing Tests

1. Create feature files in `features/`
2. Create page objects in `src/pages/`
3. Create step definitions in `src/steps/`
