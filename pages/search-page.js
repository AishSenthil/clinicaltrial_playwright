const { expect } = require('@playwright/test');

class SearchPage {
  constructor(page) {
    this.page = page;
    this.resultsHeading = page.getByRole('heading', { name: 'Search Results' });
    this.resultSummary = page.getByRole('button', {
      name: /Search Details: Viewing/,
    });
    this.searchResultCards = page.locator('.search-card');
    this.firstSearchResult = this.searchResultCards.first();
    this.firstStudyLink = this.firstSearchResult.locator('a.hit-card-title');
    this.nextPageButton = page.getByRole('button', { name: 'Next page' });
    this.searchTerm = '';
  }

  async searchFor(term) {
    this.searchTerm = term;
    const query = new URLSearchParams({ cond: term });

    await this.page.goto(`/search?${query.toString()}`);
    await expect(this.resultsHeading).toBeVisible();
    await expect(this.resultSummary).toContainText(
      /Viewing \d+-\d+ out of\s+[\d,]+ studies/i,
    );
  }

  async getResultCount() {
    const summary = await this.resultSummary.innerText();
    const count = summary.match(/out of\s+([\d,]+)\s+studies/i);

    if (!count) {
      throw new Error(`Could not read the study count from search summary: "${summary}"`);
    }

    return Number(count[1].replace(/,/g, ''));
  }

  async applyRecruitmentStatusFilter() {
    if (!this.searchTerm) {
      throw new Error('Search for a term before applying the recruitment status filter.');
    }

    const query = new URLSearchParams({
      cond: this.searchTerm,
      aggFilters: 'status:rec',
    });

    await this.page.goto(`/search?${query.toString()}`);
    await expect(this.resultSummary).toContainText(/Recruiting studies/i);
  }

  async openFirstStudy() {
    const study = await this.getFirstStudyResult();

    await this.firstStudyLink.click();
    await expect(this.page).toHaveURL(/\/study\/NCT\d+/);
    return study.studyId;
  }

  async getFirstStudyResult() {
    const [study] = await this.getFirstStudyResults(1);
    return study;
  }

  async getFirstStudyResults(limit) {
    const resultCount = await this.searchResultCards.count();
    expect(resultCount, `Expected at least ${limit} visible search results`).toBeGreaterThanOrEqual(
      limit,
    );

    const studies = [];
    for (let index = 0; index < limit; index += 1) {
      const studyLink = this.searchResultCards.nth(index).locator('a.hit-card-title');
      await expect(studyLink).toBeVisible();
      const studyHref = await studyLink.getAttribute('href');
      const studyId = studyHref && studyHref.match(/NCT\d+/)?.[0];
      const title = (await studyLink.innerText()).trim();

      if (!studyId) {
        throw new Error(
          `Could not read the NCT identifier from search result ${index + 1}: "${studyHref}"`,
        );
      }

      if (!title) {
        throw new Error(`Could not read the title from search result ${index + 1}.`);
      }

      studies.push({ studyId, title });
    }

    return studies;
  }

  async exportTopResultsAsCsv() {
    const downloadButton = this.page.locator('button[title="Download"]');
    await expect(downloadButton).toBeVisible();
    await downloadButton.evaluate((button) => button.click());

    const downloadDialog = this.page.getByRole('dialog', {
      name: 'What would you like to download?',
    });
    await expect(downloadDialog).toHaveClass(/is-visible/);
    const csvFormat = downloadDialog.locator('input[type="radio"][value="csv"]');
    await csvFormat.evaluate((input) => input.click());
    await expect(csvFormat).toBeChecked();
    const topResults = downloadDialog.locator('input[type="radio"][value="top"]');
    await topResults.evaluate((input) => input.click());
    await expect(topResults).toBeChecked();
    await expect(downloadDialog.locator('input[role="combobox"]')).toHaveValue('10');

    await this.page.evaluate(() => {
      window.__studyExportUrl = null;
      document.addEventListener(
        'click',
        (event) => {
          const target = event.target;
          const link = target instanceof Element ? target.closest('a') : null;

          if (link?.href.includes('/api/int/studies/download')) {
            window.__studyExportUrl = link.href;
          }
        },
        true,
      );
    });
    await downloadDialog
      .getByRole('button', { name: 'Download', exact: true })
      .evaluate((button) => button.click());
    const exportUrl = await this.page.evaluate(() => window.__studyExportUrl);
    if (!exportUrl) {
      throw new Error('The CSV export did not create a ClinicalTrials.gov study download link.');
    }

    return exportUrl;
  }

  async goToNextPage() {
    const initialSummary = await this.resultSummary.innerText();

    await expect(this.nextPageButton).toBeEnabled();
    await this.nextPageButton.click();
    await expect(this.resultSummary).not.toHaveText(initialSummary);
    await expect(this.resultSummary).toContainText(/Viewing 11-20 out of/i);
  }
}

module.exports = { SearchPage };
