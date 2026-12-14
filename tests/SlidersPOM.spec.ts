import { test, expect } from '../fixtures/pages.fixtures';

test.beforeEach(async ({ slidersPage}) => {
    await slidersPage.open();
});

test('Slider, через клавиатуру', async ({ slidersPage }) => {
    await slidersPage.activate();
    await slidersPage.setMinValue();
    await expect(slidersPage.slider).toHaveValue('0');
    await expect(slidersPage.sliderValue).toHaveText('0');
    await slidersPage.increase();
    await slidersPage.increase();
    await expect(slidersPage.slider).toHaveValue('2');
    await expect(slidersPage.sliderValue).toHaveText('2');
    await slidersPage.decrease();
    await expect(slidersPage.slider).toHaveValue('1');
    await expect(slidersPage.sliderValue).toHaveText('1');
    await slidersPage.setMaxValue();
    await expect(slidersPage.slider).toHaveValue('100');
    await expect(slidersPage.sliderValue).toHaveText('100');
});

test('Slider, через evaluate', async ({ slidersPage }) => {
    await slidersPage.setSliderByEvaluate('70');
    await expect(slidersPage.slider).toHaveValue('70');
    await expect(slidersPage.sliderValue).toHaveText('70');
});