import { getLandingSmokeData } from '@data-providers/landing.data';
import { test } from '../../ui/fixtures';

test.describe('Landing smoke', () => {
  test('Marketing home loads', { tag: '@sanity' }, async ({ homePage }) => {
    const data = getLandingSmokeData();
    await homePage.open();
    await homePage.assertMarketingHomeLoaded(data.expectedTitleSubstring);
  });
});
