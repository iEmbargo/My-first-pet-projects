import { type Locator, type Page } from '@playwright/test';

export class DelaysPage {
    readonly page: Page;
    readonly button: Locator;
    readonly delayText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.button = this.page.getByRole('button', { name: 'Start'});
        this.delayText = this.page.locator('#delay');
    }

    async open(): Promise<void> {
        await this.page.goto('/javaScript-delays/', {waitUntil: 'domcontentloaded'});
    }

    async start(): Promise<void> {
        await this.button.click();
    }
}