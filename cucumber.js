const common = `
    --require setup/assertions.js
    --require setup/hooks.js
    --require step-definitions/**/*.step.js
`
module.exports = {
  // default: `${common} features/**/*.feature`,
    default: `--require setup/hooks.js --require step-definitions/**/*.js --format json:./reports/cucumber_report.json features/**/*.feature`,
  
  // default: `--require setup/hooks.js --require step-definitions/**/*.js --format json:./reports/cucumber_report.json`,
  format: [
    'json:./reports/json/cucumber_report.json'
  ],
  timeout: 120000
};


