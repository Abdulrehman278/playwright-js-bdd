const reporter = require('cucumber-html-reporter');
const path = require('path');

// Define the options for the HTML reporter
const options = {
  jsonDir: path.join(__dirname, '../../reports/json'), // Path to Cucumber JSON report
  reportPath: path.join(__dirname, '../../reports/html'), // Path to the HTML report
  metadata: {
    browser: {
      name: 'chrome',
      version: '54.0'
    },
    device: 'Local test machine',
    platform: {
      name: 'Windows',
      version: '10'
    }
  },
  // You can add more options here as per your requirements
};

// Generate the report
function generateReport() {
  reporter.generate(options);
}

module.exports = generateReport;
