const { mkdirSync, rmSync } = require('node:fs');
const path = require('node:path');

async function globalSetup() {
  const allureResultsPath = path.join(__dirname, 'allure-results');

  rmSync(allureResultsPath, { recursive: true, force: true });
  mkdirSync(allureResultsPath, { recursive: true });
}

module.exports = globalSetup;
