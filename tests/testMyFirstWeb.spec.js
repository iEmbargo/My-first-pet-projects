import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/index.html');
});

test('has title', async ({ page }) => {

    await expect(page).toHaveTitle(/Интернет-магазин/);

});

test('chair has buy button', async ({ page }) => {

    const chairBuyButton = page.locator('.product-card').filter({ hasText: 'Кресло компьютерное, удобное'}).getByRole('button', { name: 'Купить'});
    await chairBuyButton.hover();
    await chairBuyButton.click()
    await expect(chairBuyButton).toBeEnabled();

});

test('navigation link', async ({ page }) => {
    const chairNavButton = page.getByRole('link', { name: 'Офисное кресло'});
    await chairNavButton.click();
});

test('form is work', async ({ page }) => {
    const emailForm = page.getByLabel('Электронная почта');
    await emailForm.fill('example@gmail.com');
    await expect(emailForm).toHaveValue('example@gmail.com');

    const checkboxForm = page.getByLabel('Согласие на отправку');
    await checkboxForm.check();
    await expect(checkboxForm).toBeChecked();

    const sendButton = page.getByRole('button', { name: 'Отправить'});
    await sendButton.click();
});


test('footer check', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await footer.hover();
});
