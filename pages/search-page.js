const { expect } = require('@playwright/test');

class SearchPage {
  constructor(page) {
    this.page = page;
    this.resultsHeading = page.getByRole('heading', { name: 'Search Results' });
    this.resultSummary = page.getByRole('button', {
      name: /Search Details: Viewing/,
    });
    this.firstStudyLink = page.locator('a[href^="/study/NCT"]').first();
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
    await expect(this.firstStudyLink).toBeVisible();
    await this.firstStudyLink.click();
    await expect(this.page).toHaveURL(/\/study\/NCT\d+/);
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
