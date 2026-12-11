import { type Locator, type Page } from '@playwright/test';

export class PopupsPage {
    readonly page: Page;
    readonly alertPopup: Locator;
    readonly confirmPopup: Locator;
    readonly promptPopup: Locator;
    constructor (page: Page) {
        this.page = page;
        this.alertPopup = this.page.getByRole('button', { name: 'Alert Popup'});
        this.confirmPopup = this.page.getByRole('button', { name: 'Confirm Popup'});
        this.promptPopup = this.page.getByRole('button', { name: 'Prompt Popup'});
    }

    async open(): Promise<void> {
        await this.page.goto('/popups/', { waitUntil: 'domcontentloaded'});
    }

    async alertPopupClick(): Promise<void> {
        await this.alertPopup.click();
    }

    async confirmPopupClick(): Promise<void> {
        await this.confirmPopup.click();
    }

    async promptPopupCLick(): Promise<void> {
        await this.promptPopup.click();
    }

    checkText(value: string): Locator {
        return this.page.getByText(value);
    }
}