import {type Locator, type Page } from '@playwright/test';

export class FormFieldsPage {
    readonly page: Page;
    readonly nameInput: Locator;
    readonly passwordInput: Locator;
    readonly emailInput: Locator;
    readonly messageInput: Locator;
    readonly selectInput: Locator;
    readonly listTools: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = this.page.getByTestId('name-input');
        this.passwordInput = this.page.getByLabel('Password');
        this.selectInput = this.page.getByTestId('automation');
        this.listTools = this.page.locator('#feedbackForm').getByRole('listitem');
        this.emailInput = this.page.getByTestId('email');
        this.messageInput = this.page.getByTestId('message');
        this.submitButton = this.page.getByRole('button', { name: 'Submit'});
    }

    async open(): Promise<void> {
        await this.page.goto('/form-fields/', { waitUntil: 'domcontentloaded'});
    }

    async setCheckbox(value: string): Promise<void> {
        await this.page.getByLabel(value).check();
    }
    
    getCheckbox(value: string): Locator {
        return this.page.getByLabel(value);
    }

    async submit(): Promise<void> {
        await this.submitButton.click();
    }
}