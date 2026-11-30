const { expect } = require('@playwright/test');

class StudyDetailsPage {
  constructor(page) {
    this.page = page;
    this.main = page.locator('main');
    this.studyTitle = this.main.getByRole('heading').first();
  }

  async validateStudyDetails(expectedStudyId) {
    await expect(this.studyTitle).toBeVisible();
    await expect(this.main).toContainText(`ClinicalTrials.gov ID ${expectedStudyId}`);
    await expect(this.main).toContainText(/Sponsor\s+\S+/);
  }

  async getSponsorName() {
    const mainText = await this.main.innerText();
    const sponsor = mainText.match(/(?:^|\n)Sponsor\s+([^\n]+)/);

    if (!sponsor || !sponsor[1].trim()) {
      throw new Error('Could not find sponsor information on the study details page.');
    }

    return sponsor[1].trim();
  }
}

module.exports = { StudyDetailsPage };
