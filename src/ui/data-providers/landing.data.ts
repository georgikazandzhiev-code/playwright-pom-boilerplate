import { SITE_TITLE_SUBSTRING } from '@utils/constants';

export type LandingSmokeData = {
  expectedTitleSubstring: string;
};

/**
 * Data for landing smoke tests. Imports shared strings from constants — never duplicates them.
 * @param overrides - Optional partial overrides for the default landing data.
 */
export const getLandingSmokeData = (overrides: Partial<LandingSmokeData> = {}): LandingSmokeData => ({
  expectedTitleSubstring: SITE_TITLE_SUBSTRING,
  ...overrides,
});
