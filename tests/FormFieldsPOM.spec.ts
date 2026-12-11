import {test, expect} from '../fixtures/pages.fixtures';


test.beforeEach(async ({ formFieldsPage }) => {
    await formFieldsPage.open();
});

test('Form fields', async ({ formFieldsPage, page }) => {
    let message = '';
    page.once('dialog', async (dialog) => {
        message = dialog.message();
        await dialog.accept();
    })


    await formFieldsPage.nameInput.fill('Jack');
    await expect(formFieldsPage.nameInput).toHaveValue('Jack');

    await formFieldsPage.passwordInput.fill('qwerty');
    await expect(formFieldsPage.passwordInput).toHaveValue('qwerty');

    await formFieldsPage.setCheckbox('Water');
    await formFieldsPage.setCheckbox('Coffee');
    await expect(formFieldsPage.getCheckbox('Water')).toBeChecked();
    await expect(formFieldsPage.getCheckbox('Coffee')).toBeChecked();

    await formFieldsPage.setCheckbox('Blue');
    await expect(formFieldsPage.getCheckbox('Blue')).toBeChecked();
    await formFieldsPage.setCheckbox('#FFC0CB');
    await expect(formFieldsPage.getCheckbox('Blue')).not.toBeChecked();
    await expect(formFieldsPage.getCheckbox('#FFC0CB')).toBeChecked();

    await formFieldsPage.selectInput.selectOption('Yes');
    await expect(formFieldsPage.selectInput).toHaveValue('yes');

    await expect(formFieldsPage.listTools).toHaveCount(5);

    await formFieldsPage.emailInput.fill('example@gmail.com');
    await expect(formFieldsPage.emailInput).toHaveValue('example@gmail.com');

    await formFieldsPage.messageInput.fill('Hello, world!');
    await expect(formFieldsPage.messageInput).toHaveValue('Hello, world!');

    await formFieldsPage.submit();
    expect(message).toBe('Message received!');

    await expect(formFieldsPage.nameInput).toHaveValue('');
    await expect(formFieldsPage.passwordInput).toHaveValue('');
    await expect(formFieldsPage.selectInput).toHaveValue('');
    await expect(formFieldsPage.emailInput).toHaveValue('');
    await expect(formFieldsPage.messageInput).toHaveValue('');
});