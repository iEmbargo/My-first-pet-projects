// Эталонный пример архитектуры: TypeScript + Page Object + Custom Fixture в Playwright

import { type Locator, type Page, test as base, expect } from '@playwright/test';

// ============================================================================
// 1. Page Object класс (обычно лежит в pages/ModalsPage.ts)
// ============================================================================
export class ModalsPage {
  readonly page: Page;
  readonly simpleModalOpenBtn: Locator;
  readonly simpleModalContainer: Locator;
  readonly simpleModalCloseBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.simpleModalOpenBtn = page.getByRole('button', { name: 'Simple Modal' });
    this.simpleModalContainer = page.locator('#pum-1318');
    // Скоупинг: ищем кнопку Close строго ВНУТРИ контейнера конкретной модалки!
    this.simpleModalCloseBtn = this.simpleModalContainer.getByRole('button', { name: 'Close' });
  }

  async open(): Promise<void> {
    await this.page.goto('/modals/');
  }

  async openSimpleModal(): Promise<void> {
    await this.simpleModalOpenBtn.click();
  }

  async closeSimpleModal(): Promise<void> {
    await this.simpleModalCloseBtn.click();
  }
}

// ============================================================================
// 2. Кастомная фикстура (обычно лежит в fixtures/pages.fixture.ts)
// ============================================================================
type MyPages = {
  modalsPage: ModalsPage;
};

export const test = base.extend<MyPages>({
  modalsPage: async ({ page }, use) => {
    const modalsPage = new ModalsPage(page);
    await use(modalsPage);
  },
});

export { expect };

// ============================================================================
// 3. Чистый и читаемый тест (обычно лежит в tests/modals.spec.ts)
// ============================================================================
/*
import { test, expect } from '../fixtures/pages.fixture';

test('Открытие и закрытие Simple Modal', async ({ modalsPage }) => {
  // Arrange
  await modalsPage.open();
  await expect(modalsPage.simpleModalContainer).toBeHidden();

  // Act & Assert — Открытие
  await modalsPage.openSimpleModal();
  await expect(modalsPage.simpleModalContainer).toBeVisible();

  // Act & Assert — Закрытие
  await modalsPage.closeSimpleModal();
  await expect(modalsPage.simpleModalContainer).toBeHidden();
});
*/
