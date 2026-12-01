const { readFileSync } = require('node:fs');
const path = require('node:path');
const { expect, test } = require('../fixtures/test');
const { SearchPage } = require('../../pages/search-page');
const { StudyDetailsPage } = require('../../pages/study-details-page');

const searchTermsCsv = readFileSync(
  path.join(__dirname, '../test-data/search-terms.csv'),
  'utf8',
);
const [header, ...rows] = searchTermsCsv.trim().split(/\r?\n/);

if (header !== 'searchTerm' || rows.length === 0) {
  throw new Error('search-terms.csv must have a "searchTerm" header and at least one data row.');
}

const searchTerms = rows
  .map((row, index) => {
    const value = row.trim();

    if (!value) {
      return '';
    }

    if (/^"(?:[^"]|"")*"$/.test(value)) {
      return value.slice(1, -1).replace(/""/g, '"');
    }

    if (/[",]/.test(value)) {
      throw new Error(`Invalid CSV value on row ${index + 2} of search-terms.csv.`);
    }

    return value;
  })
  .filter(Boolean);

if (searchTerms.length === 0) {
  throw new Error('search-terms.csv must contain at least one search term.');
}

for (const searchTerm of searchTerms) {
  test(`search ${searchTerm}, filter recruiting studies, and validate study details`, async ({
    page,
    step,
  }) => {
    const searchPage = new SearchPage(page);
    const studyDetailsPage = new StudyDetailsPage(page);

    await step(`Search for ${searchTerm}`, async () => {
      await searchPage.searchFor(searchTerm);
    });

    await step('Verify result count is greater than zero', async () => {
      expect(await searchPage.getResultCount()).toBeGreaterThan(0);
    });

    await step('Apply recruitment status filter', async () => {
      await searchPage.applyRecruitmentStatusFilter();
    });

    await step('Validate study details page', async () => {
      const firstResultStudyId = await searchPage.openFirstStudy();
      await studyDetailsPage.validateStudyDetails(firstResultStudyId);
    });

    await step('Verify sponsor information', async () => {
      expect(await studyDetailsPage.getSponsorName()).toBeTruthy();
    });
  });

  test(`validate search result pagination for ${searchTerm}`, async ({ page, step }) => {
    const searchPage = new SearchPage(page);

    await step(`Search for ${searchTerm}`, async () => {
      await searchPage.searchFor(searchTerm);
    });

    await step('Go to the next page of results', async () => {
      await searchPage.goToNextPage();
    });
  });

  test(`compare first 10 ${searchTerm} UI results with API responses`, async ({
    page,
    request,
    step,
  }) => {
    const searchPage = new SearchPage(page);
    let uiStudies;

    await step(`Search for ${searchTerm}`, async () => {
      await searchPage.searchFor(searchTerm);
    });

    await step('Read the first 10 UI search results', async () => {
      uiStudies = await searchPage.getFirstStudyResults(10);
    });

    await step('Compare all 10 UI results with study API responses', async () => {
      for (const [index, uiStudy] of uiStudies.entries()) {
        const response = await request.get(
          `https://clinicaltrials.gov/api/v2/studies/${uiStudy.studyId}`,
        );
        expect(
          response.ok(),
          `Study API request failed for UI result ${index + 1} (${uiStudy.studyId}) with status ${response.status()}`,
        ).toBe(true);

        const apiStudy = await response.json();
        const identification = apiStudy.protocolSection?.identificationModule;
        const apiValues = {
          nctId: identification?.nctId,
          briefTitle: identification?.briefTitle,
        };
        const comparisonPassed =
          apiValues.nctId === uiStudy.studyId &&
          apiValues.briefTitle?.trim() === uiStudy.title;
        const formatTitle = (title) =>
          title && title.length > 30 ? `${title.slice(0, 27)}...` : title || 'N/A';
        const separator = '='.repeat(36);
        const validationLog = [
          separator,
          `Study Validation #${index + 1}`,
          separator,
          `${'UI Study ID'.padEnd(19)}: ${uiStudy.studyId}`,
          `${'API Study ID'.padEnd(19)}: ${apiValues.nctId || 'N/A'}`,
          '',
          `${'UI Title'.padEnd(19)}: ${formatTitle(uiStudy.title)}`,
          `${'API Title'.padEnd(19)}: ${formatTitle(apiValues.briefTitle)}`,
          '',
          `${'Validation Result'.padEnd(19)}: ${comparisonPassed ? 'PASS' : 'FAIL'}`,
          separator,
        ].join('\n');
        console.log(validationLog);

        expect(
          identification,
          `Study API response for UI result ${index + 1} should include identification details`,
        ).toBeTruthy();
        expect(identification.nctId, `NCT ID mismatch for UI result ${index + 1}`).toBe(
          uiStudy.studyId,
        );
        expect(
          identification.briefTitle.trim(),
          `Title mismatch for UI result ${index + 1} (${uiStudy.studyId})`,
        ).toBe(uiStudy.title);
      }
    });
  });

  test(`export top 10 ${searchTerm} results as CSV`, async ({ page, step }) => {
    const searchPage = new SearchPage(page);
    let download;
    let exportedCsv;

    await step(`Search for ${searchTerm}`, async () => {
      await searchPage.searchFor(searchTerm);
    });

    await step('Export the top 10 results as CSV', async () => {
      download = await searchPage.exportTopResultsAsCsv();
      expect(download.url()).toContain('/api/int/studies/download?');
      expect(download.suggestedFilename()).toMatch(/\.csv$/i);
    });

    await step('Verify the CSV export response', async () => {
      const exportResponse = await page.request.get(download.url());
      expect(exportResponse.ok()).toBe(true);
      expect(exportResponse.headers()['content-type']).toContain('text/csv');
      expect(exportResponse.headers()['content-disposition']).toMatch(/filename=.*\.csv/i);
    });

    await step('Verify the downloaded CSV contains the exported studies', async () => {
      exportedCsv = readFileSync(await download.path(), 'utf8');
      expect(exportedCsv).toContain('NCT Number');
      const rows = exportedCsv.trim().split(/\r?\n/);
      expect(rows.length).toBe(11);
    });
  });
}
