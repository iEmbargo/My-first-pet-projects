import { test, expect } from '../fixtures/pages.fixtures';

test('JS Delays', async ({ delaysPage }) => {
    await delaysPage.open();
    await delaysPage.start();
    await expect(delaysPage.delayText).toContainText('Liftoff!', { timeout: 15000});
});