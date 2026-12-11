import { test, expect } from "../fixtures/pages.fixtures";


test.beforeEach(async ({ popupPage }) => {
    await popupPage.open();
});


test('Alert popup', async ({ popupPage, page }) => {
    let message = '';
    page.once('dialog', async (dialog) => {
        message = dialog.message();
        await dialog.accept();
    });
    await popupPage.alertPopupClick();
    expect(message).toBe('Hi there, pal!');

});

test('Confirm popup, accept', async ({ popupPage, page }) => {
    let message = '';
    page.once('dialog', async (dialog) => {
        message = dialog.message();
        await dialog.accept();
    })
    await popupPage.confirmPopupClick();
    expect(message).toBe('OK or Cancel, which will it be?');
    await expect(popupPage.checkText('OK it is!')).toBeVisible();
});

test('Confirm popup, decline', async ({ popupPage, page }) => {
    let message = '';
    page.once('dialog', async (dialog) => {
        message = dialog.message();
        await dialog.dismiss();
    })
    await popupPage.confirmPopupClick();
    expect(message).toBe('OK or Cancel, which will it be?');
    await expect(popupPage.checkText('Cancel it is!')).toBeVisible();
});

test('Prompt popup, fill', async ({ popupPage, page}) => {
    let message = '';
    let name = 'Roman';
    page.once('dialog', async (dialog) => {
        message = dialog.message();
        await dialog.accept(name);
    });
    await popupPage.promptPopupCLick();
    expect(message).toBe("Hi there, what's your name?");
    await expect(popupPage.checkText(`Nice to meet you, ${name}!`)).toBeVisible();
});

test('Prompt popup, empty field', async ({ popupPage, page}) => {
    let message = '';
    page.once('dialog', async (dialog) => {
        message = dialog.message();
        await dialog.accept('');
    });
    await popupPage.promptPopupCLick();
    expect(message).toBe("Hi there, what's your name?");
    await expect(popupPage.checkText(`Fine, be that way...`)).toBeVisible();
});

test('Prompt popup, cancel', async ({ popupPage, page}) => {
    let message = '';
    page.once('dialog', async (dialog) => {
        message = dialog.message();
        await dialog.dismiss();
    });
    await popupPage.promptPopupCLick();
    expect(message).toBe("Hi there, what's your name?");
    await expect(popupPage.checkText(`Fine, be that way...`)).toBeVisible();
});