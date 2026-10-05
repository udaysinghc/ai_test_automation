module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['src/steps/**/*.ts', 'src/hooks/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'junit:reports/cucumber-report.xml',
      'message:reports/cucumber-messages.ndjson'
    ],
    formatOptions: { snippetInterface: 'async-await' },
    publishQuiet: true
  }
};
