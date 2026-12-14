import { type Page, type Locator } from '@playwright/test';

export class SlidersPage {
    readonly page: Page;
    readonly slider: Locator;
    readonly sliderValue: Locator;

    constructor(page: Page) {
        this.page = page;
        this.slider = this.page.getByRole('slider');
        this.sliderValue = this.page.locator('#value');
    }

    async open() {
        await this.page.goto('/slider/', { waitUntil: 'domcontentloaded'});
    }

    async activate(): Promise<void> {
        await this.slider.click();
    }

    async increase(): Promise<void> {
        await this.slider.press('ArrowRight');
    }

    async decrease(): Promise<void> {
        await this.slider.press('ArrowLeft');
    }

    async setMaxValue(): Promise<void> {
        await this.slider.press('End');
    }

    async setMinValue(): Promise<void> {
        await this.slider.press('Home');
    }

    async setSliderByEvaluate(value: string): Promise <void> {
        await this.slider.evaluate((element: HTMLInputElement, newValue: string) => {
            element.value = newValue;
            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
        }, value);
    }
}