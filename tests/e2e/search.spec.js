const { expect, test } = require('../fixtures/test');
const { SearchPage } = require('../../pages/search-page');
const { StudyDetailsPage } = require('../../pages/study-details-page');

test('search diabetes, filter recruiting studies, and validate study details', async ({
  page,
  step,
}) => {
  const searchPage = new SearchPage(page);
  const studyDetailsPage = new StudyDetailsPage(page);

  await step('Search for diabetes', async () => {
    await searchPage.searchFor('diabetes');
  });

  await step('Verify result count is greater than zero', async () => {
    expect(await searchPage.getResultCount()).toBeGreaterThan(0);
  });

  await step('Apply recruitment status filter', async () => {
    await searchPage.applyRecruitmentStatusFilter();
  });

  await step('Validate study details page', async () => {
    await searchPage.openFirstStudy();
    await studyDetailsPage.validateStudyDetails();
  });

  await step('Verify sponsor information', async () => {
    expect(await studyDetailsPage.getSponsorName()).toBeTruthy();
  });
});

test('validate search result pagination', async ({ page, step }) => {
  const searchPage = new SearchPage(page);

  await step('Search for diabetes', async () => {
    await searchPage.searchFor('diabetes');
  });

  await step('Go to the next page of results', async () => {
    await searchPage.goToNextPage();
  });
});
