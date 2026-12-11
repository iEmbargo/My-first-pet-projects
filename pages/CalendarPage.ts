import { type Locator, type Page } from '@playwright/test';

export class CalendarPage {
    readonly page: Page;
    readonly dateInput: Locator;
    readonly dateTable: Locator;
    readonly nextMonth: Locator;
    readonly previousMonth: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dateInput = this.page.getByLabel('Select or enter a date');
        this.dateTable = this.page.locator('.dp-cal');
        this.nextMonth = this.dateTable.getByRole('button', {name: 'Next Month'});
        this.previousMonth = this.dateTable.getByRole('button', { name: 'Previous Month'});
    }

    async open(): Promise<void> {
        await this.page.goto('/calendars/', { waitUntil: 'domcontentloaded'});
    }

    async openCalendar(): Promise<void> {
        await this.dateInput.click();
    }

    async setPastDate(year: string, month: string): Promise<void> {
        for (let i = 0; i < 500; i++) {
            let currentYear = await this.dateTable.locator('.dp-cal-year').innerText();
            let currentMonth = await this.dateTable.locator('.dp-cal-month').innerText();
            if (currentYear === year && currentMonth === month) break;
            await this.previousMonth.click();
        }
    }

    async setFutureDate(year: string, month: string): Promise<void> {
        for (let i = 0; i < 500; i++) {
            let currentYear = await this.dateTable.locator('.dp-cal-year').innerText();
            let currentMonth = await this.dateTable.locator('.dp-cal-month').innerText();
            if (currentYear === year && currentMonth === month) break;
            await this.nextMonth.click();
        }
    }
}