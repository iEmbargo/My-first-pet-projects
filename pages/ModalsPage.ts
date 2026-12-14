import { type Locator, type Page } from '@playwright/test';

export class ModalsPage {
    readonly page: Page;
    readonly simpleModal: Locator;
    readonly formModal: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly messageInput: Locator;
    readonly messageResponse: Locator;
    readonly backButton: Locator;
    readonly nameRequired: Locator;
    readonly emailValidate: Locator;

    constructor(page: Page) {
        this.page = page;
        this.simpleModal = this.page.locator('#pum-1318');
        this.formModal = this.page.locator('#pum-674');
        this.nameInput = this.formModal.getByLabel('Name');
        this.emailInput = this.formModal.getByLabel('Email');
        this.messageInput = this.formModal.getByLabel('Message');
        this.messageResponse = this.formModal.getByRole('heading', { name: /Thank you for your response. /});
        this.backButton = this.formModal.getByRole('button', { name: 'Back'});
        this.nameRequired = this.formModal.getByRole('link', { name: /Name: This field is required./});
        this.emailValidate = this.formModal.getByRole('link', { name: /Email: Please enter a valid email address/});
        
    }

    async open(): Promise<void> {
        await this.page.goto('/modals/', { waitUntil: 'domcontentloaded'});
    }

    async openSimpleModal(): Promise<void> {
        await this.page.getByRole('button', { name: 'Simple Modal'}).click();
    }

    async openFormModal(): Promise<void> {
        await this.page.getByRole('button', { name: 'Form Modal'}).click();
    }

    async closeSimpleModal(): Promise<void> {
        await this.simpleModal.getByRole('button', { name: 'Close'}).click();
    }

    async closeFormModal(): Promise<void> {
        await this.formModal.getByRole('button', { name: 'Close'}).click();
    }

    async fillName(value: string): Promise<void> {
        await this.nameInput.fill(value);
    }

    async fillEmail(value: string): Promise<void> {
        await this.emailInput.fill(value);
    }

    async fillMessage(value: string): Promise<void> {
        await this.messageInput.fill(value);
    }

    async submit(): Promise<void> {
        await this.formModal.getByRole('button', { name: 'Submit'}).click();
    }

    async back(): Promise<void> {
        await this.backButton.click();
    }
}