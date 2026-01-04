require('dotenv').config();
const playwright = require("playwright");
const { Before, After, BeforeAll, AfterAll, setWorldConstructor } = require("@cucumber/cucumber");
const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

// Store report data
let reportData = [];

BeforeAll(async () => {
  console.log("Launching Browser...");
  global.browser = await playwright.chromium.launch({
    headless: process.env.HEADLESS === 'false',
    args: ['--start-maximized']
  });

  // Relative path for screenshots directory (inside project)
  const screenshotsDir = path.join(process.cwd(), 'sc');
  
  // Check if screenshotsDir exists, if not, create it
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
    console.log("Screenshots directory created at:", screenshotsDir);
  }
});

Before(async () => {
  console.log("Creating new context and page...");

  global.context = await global.browser.newContext({
    ignoreHTTPSErrors: true,
    permissions: ['geolocation', 'notifications'],
    viewport: null,
    screen: { width: 1920, height: 1080 }
  });

  global.page = await global.context.newPage();

  const url = process.env.URL;
  await global.page.goto(url, { timeout: 120000 });
});

After(async function (scenario) {
  console.log("Closing context and page...");

  if (scenario.result.status === 'FAILED' && global.page) {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const scenarioName = scenario.pickle.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();

    const screenshotsDir = path.join(process.cwd(), 'sc');
    const screenshotPath = path.join(screenshotsDir, `${scenarioName}.png`);

    await global.page.screenshot({ path: screenshotPath });
    console.log(`Screenshot captured at: ${screenshotPath}`);

    if (this.attach) {
      const screenshotBuffer = fs.readFileSync(screenshotPath);
      this.attach(screenshotBuffer, 'image/png');
    }
  }

  if (global.page) {
    await global.page.close();
  }

  if (global.context) {
    await global.context.close();
  }
});

AfterAll(async () => {
  console.log("Closing Browser...");

  if (global.browser) {
    try {
      await global.browser.close();
      console.log('Browser closed successfully.');
    } catch (error) {
      console.error("Error while closing the browser:", error);
    }
  }

  // Relative path for the reports directory
  const reportDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir);
  }

  const options = {
    jsonFile: './reports/cucumber_report.json',
    reportPath: './reports/cucumber_report.html',
    metadata: {
      browser: { name: 'chrome', version: '95' },
      device: 'Local test',
      platform: { name: 'windows', version: '10' },
    },
  };

  if (fs.existsSync(options.jsonFile)) {
    reporter.generate(options);
    console.log('Report generated successfully!');
  } else {
    console.error('Error: JSON report file not found!');
  }
});
