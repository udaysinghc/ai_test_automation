const reporter = require('cucumber-html-reporter');
const multiReporter = require('multiple-cucumber-html-reporter');
const path = require('path');
const fs = require('fs');

// Browser used for this run (set by GitHub Actions or locally). Default: chromium
const browserName = (process.env.BROWSER || 'chromium').toLowerCase();
// The report only has icons for chrome / firefox / safari / edge
const reportBrowser = { chromium: 'chrome', chrome: 'chrome', msedge: 'edge', firefox: 'firefox', webkit: 'safari' }[browserName] || browserName;

const singleReportOptions = {
  theme: 'bootstrap',
  jsonFile: path.join(__dirname, '../../reports/cucumber-report.json'),
  output: path.join(__dirname, '../../reports/cucumber-report.html'),
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': process.env.ENV || 'dev',
    'Browser': browserName,
    'Platform': process.platform,
    'Executed': new Date().toLocaleString()
  }
};

const multiReportOptions = {
  reportName: 'UI Automation Test Report',
  reportPath: path.join(__dirname, '../../reports/multi-report'),
  jsonDir: path.join(__dirname, '../../reports'),
  openReportInBrowser: false,
  displayDuration: true,
  displayReportTime: true,
  metadata: {
    browser: {
      name: reportBrowser,
      version: browserName
    },
    device: process.env.CI ? 'GitHub Actions' : 'Local Machine',
    platform: {
      name: process.platform,
      version: require('os').release()
    }
  },
  customData: {
    title: 'Test Execution Info',
    data: [
      { label: 'Project', value: 'UI Automation Framework' },
      { label: 'Environment', value: process.env.ENV || 'dev' },
      { label: 'Browser', value: browserName },
      { label: 'Execution Date', value: new Date().toLocaleString() }
    ]
  }
};

if (fs.existsSync(singleReportOptions.jsonFile)) {
  reporter.generate(singleReportOptions);
  console.log('✓ Single Cucumber HTML report generated at: reports/cucumber-report.html');
}

if (fs.existsSync(multiReportOptions.jsonDir)) {
  multiReporter.generate(multiReportOptions);
  console.log('✓ Multiple Cucumber HTML report generated at: reports/multi-report/index.html');
}

console.log('\nAll reports generated successfully!');
console.log('Available reports:');
console.log('  - HTML Report: reports/cucumber-report.html');
console.log('  - Multi Report: reports/multi-report/index.html');
console.log('  - JSON Report: reports/cucumber-report.json');
console.log('  - JUnit XML: reports/cucumber-report.xml');