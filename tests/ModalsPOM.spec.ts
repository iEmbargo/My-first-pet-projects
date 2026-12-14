import { test, expect } from '../fixtures/pages.fixtures';

test.beforeEach(async ({ modalsPage }) => {
    await modalsPage.open();
});

test('Simple table', async ({ modalsPage }) => {
    await modalsPage.openSimpleModal();
    await expect(modalsPage.simpleModal).toBeVisible();
    await expect(modalsPage.simpleModal).toContainText('Simple Modal');
    await modalsPage.closeSimpleModal();
    await expect (modalsPage.simpleModal).toBeHidden();
})

test('Form modal, positive ', async ({ modalsPage }) => {
    await modalsPage.openFormModal();
    await expect(modalsPage.formModal).toBeVisible();
    await modalsPage.fillName('Jack');
    await expect(modalsPage.nameInput).toHaveValue('Jack');
    await modalsPage.fillEmail('example@gmail.com');
    await expect(modalsPage.emailInput).toHaveValue('example@gmail.com');
    await modalsPage.fillMessage('Hello, world!');
    await expect(modalsPage.messageInput).toHaveValue('Hello, world!');
    await modalsPage.submit();
    await expect(modalsPage.messageResponse).toBeVisible();
    await modalsPage.back();
    await expect(modalsPage.nameInput).toHaveValue('');
    await expect(modalsPage.emailInput).toHaveValue('');
    await expect(modalsPage.messageInput).toHaveValue('');
    await modalsPage.closeFormModal();
    await expect(modalsPage.formModal).toBeHidden();
});

test('Form modal, empty name field', async ({ modalsPage }) => {
    await modalsPage.openFormModal();
    await expect(modalsPage.nameRequired).toBeHidden();
    await modalsPage.submit();
    await expect(modalsPage.nameRequired).toBeVisible();
    await expect(modalsPage.nameInput).toHaveAttribute('aria-invalid', 'true');
});

test('Form modal, проверка валидации поля email', async ({ modalsPage }) => {
    await modalsPage.openFormModal();
    await expect(modalsPage.emailValidate).toBeHidden();
    await modalsPage.fillName('Jack');
    await modalsPage.fillEmail('qwerty');
    await modalsPage.submit();
    await expect(modalsPage.emailValidate).toBeVisible();
    await expect(modalsPage.emailInput).toHaveAttribute('aria-invalid', 'true');
});