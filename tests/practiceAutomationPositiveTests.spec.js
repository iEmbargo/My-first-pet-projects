import { test,  expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.goto('https://practice-automation.com/', { waitUntil: 'domcontentloaded'});
})

    test('JavaScript Delays', async ({ page }) => {

        const delayLink = page.getByRole('link', { name: 'JavaScript Delays'});
        await delayLink.click();

        const startButton = page.getByRole('button', { name: 'Start'});
        await startButton.click();

        await expect(page.getByText('Liftoff!')).toBeVisible({ timeout: 10000 });
    });

    test('Form fields', async ({ page }) => {

        const formField = page.getByRole('link', { name: 'Form Fields'});
        await formField.click();

        const labelOfName = page.getByTestId('name-input');
        await labelOfName.fill('Roman');
        await expect(labelOfName).toHaveValue('Roman');

        const labelOfPassword = page.getByText('Password');
        await labelOfPassword.fill('qwerty');
        await expect(labelOfPassword).toHaveValue('qwerty');
        
        await page.getByLabel('Water').check();
        await expect(page.getByLabel('Water')).toBeChecked();
        await page.getByLabel('Coffee').check();
        await expect(page.getByLabel('Coffee')).toBeChecked();
        await expect(page.getByLabel('Milk')).not.toBeChecked();

        await page.getByLabel('Green').check();
        await expect(page.getByLabel('Green')).toBeChecked();
        await page.getByLabel('#FFC0CB').check();
        await expect(page.getByLabel('Green')).not.toBeChecked();
        await expect(page.getByLabel('#FFC0CB')).toBeChecked();


        const selectLike = page.getByTestId('automation');
        await selectLike.selectOption('yes');
        await expect(selectLike).toHaveValue('yes');

        const listOfTools = page.getByText('Selenium Playwright');
        await expect(listOfTools).toBeVisible();
        await listOfTools.selectText();

        const email = page.getByTestId('email');
        await email.fill('example@gmail.com');
        await expect(email).toHaveValue('example@gmail.com');

        const messageField = page.getByTestId('message');
        await messageField.fill("Hello, i'm studying automation tools. It's actually feel interesting so i enjoy it. I'm doing my best and trying to get hire to my first job as a AQA");

        const submitButton = page.getByRole('button', { name: 'Submit'});
        await submitButton.click();

        
    });

    test('Alert Popups', async ({ page }) => {
        const goToPopups = page.getByRole('link', { name: 'Popups'});
        await goToPopups.click();

        page.once('dialog', async (dialog) => {  
            expect(dialog.message()).toBe('Hi there, pal!');
            await dialog.accept();
        });

        await page.getByRole('button', { name: 'Alert Popup'}).click();

    });

    test('Confirm Popup accept', async ({ page }) => {
        const goToPopups = page.getByRole('link', { name: 'Popups'});
        await goToPopups.click();

        page.once('dialog', async (dialog) => {
            expect(dialog.type()).toBe('confirm');
            await dialog.accept();
        });

        await page.getByRole('button', { name: 'Confirm Popup'}).click();

        await expect(page.getByText('OK it is!')).toBeVisible();
    });

    test('Confirm Popup decline', async ({ page }) => {
        const goToPopups = page.getByRole('link', { name: 'Popups'});
        await goToPopups.click();

        page.once('dialog', async (dialog) => {
            expect(dialog.type()).toBe('confirm');
            await dialog.dismiss();
        });

        await page.getByRole('button', { name: 'Confirm Popup'}).click();

        await expect(page.getByText('Cancel it is!')).toBeVisible();
    });

    test('Prompt Popup accept', async ({ page }) => {
        const goToPopups = page.getByRole('link', { name: 'Popups'});
        await goToPopups.click();

        page.once('dialog', async (dialog) => {
            expect(dialog.type()).toBe('prompt');
            await dialog.accept('Roman');
        });

        await page.getByRole('button', { name: 'Prompt Popup'}).click();

        await expect(page.getByText('Nice to meet you, Roman!')).toBeVisible();
    });


    test('Prompt Popup dismiss', async ({ page }) => {
        const goToPopups = page.getByRole('link', { name: 'Popups'});
        await goToPopups.click();

        page.once('dialog', async (dialog) => {
            expect(dialog.type()).toBe('prompt');
            await dialog.dismiss();
        });

        await page.getByRole('button', { name: 'Prompt Popup'}).click();

        await expect(page.getByText('Fine, be that way...')).toBeVisible();
    });

    
    test('Slider test(evaluate)', async ({ page }) => {
        const goToSlider = page.getByRole('link', { name: 'Sliders'});
        await goToSlider.click();

        await page.getByRole('slider').evaluate((element) => {   // 
            element.value = 50;
            element.dispatchEvent(new Event('input', { bubbles: true}));
            element.dispatchEvent(new Event('change', { bubbles: true}));
        })

        await expect(page.getByRole('slider')).toHaveValue('50');
    });

    test('Slider test(keyboard', async ({ page }) => {
        const goToSlider = page.getByRole('link', { name: 'Sliders'});
        await goToSlider.click();

        const slider = page.getByRole('slider');
        await slider.click();
        await slider.press('End');

        await expect(slider).toHaveValue('100');
    });

    test('Calendars', async ({ page }) => {
        await page.getByRole('link', { name: 'Calendars'}).click();

        await page.waitForLoadState('networkidle'); // Не рекомендуется использовать 'networkidle' документацией!!!
        // Здесь один из подводных камней в том, что при переходе на другую страницу через простой клик, Плэйврайт не дожидался полной загрузки
        // необходимых элементов, из-за чего при клике на поле календаря виджет не появлялся, т.к. обработчик не успевал прогрузиться.
        // Решение: использовать goto - в нём по умолчанию есть свойство waitUntil: 'load', использовать waitForLoadState('load')
        // Но лучше использовать web-first проверки, которые автоматом повторяются, пока не будет выполнено условие или не истечёт тайм-аут.


        const input = page.getByLabel('Select or enter a date');
        await input.click();
        
        const picker = page.locator('.dp-cal');
        await expect(picker).toBeVisible();

        const targetMonth = 'December';
        const targetYear = '2026';

        for (let i = 0; i < 24; i++) {
            const month = await picker.locator('.dp-cal-month').innerText();
            const year = await picker.locator('.dp-cal-year').innerText();
            if (month === targetMonth && year === targetYear) break;
            await picker.getByRole('button', { name: 'Next Month' }).click();
        }

        await picker.getByRole('button', { name: /Dec 15 2026/ }).click();
        await expect(input).toHaveValue('2026-12-15');
       
        
    });

    test('Calendars another way', async ({ page }) => {
        //await page.getByRole('link', { name: 'Calendars'}).click();
        //await page.waitForLoadState('load');

        await page.goto('https://practice-automation.com/calendars/', {waitUntil: 'domcontentloaded'});

        const input = page.getByLabel('Select or enter a date');
        await input.click();

        const picker = page.locator('.dp-cal');
        await expect(picker).toBeVisible();

        const targetMonth = 'August';
        const targetYear = '2003';

        let isTarget = false;
        while (!isTarget) {
            const month = await picker.locator('.dp-cal-month').innerText();
            const year = await picker.locator('.dp-cal-year').innerText();
            if (month === targetMonth && year === targetYear) {
                 isTarget = true;
            } else {
                await picker.getByRole('button', { name: 'Previous Month'}).click();
            }
            
            
        }

        await picker.getByRole('button', { name: /Aug 15 2003/ }).click();
        await expect(input).toHaveValue('2003-08-15');

    });

    test('Modals', async ({ page }) => {
        
        await test.step('Go to modal page', async () => {
            const goToModals = page.getByRole('link', { name: 'Modals'});
            await goToModals.click();
            await page.waitForLoadState('load');
        });
            
        await test.step('Simple modal', async () => {
            await expect(page.locator('#pum-1318')).not.toBeVisible()
            await page.getByRole('button', { name: 'Simple Modal'}).click();
            await expect(page.locator('#pum-1318')).toBeVisible();
            await page.getByRole('button', { name: 'Close'}).click();
            await expect(page.locator('#pum-1318')).toBeHidden();
        });
            
        await test.step('Form modal', async () => {
            await expect(page.locator('#pum-674')).toBeHidden();
            await page.getByRole('button', { name: 'Form Modal'}).click();
            await expect(page.locator('#pum-674')).toBeVisible();
            await page.getByLabel('Name').fill('Jack');
            await page.getByLabel('Email').fill('example@gmail.com');
            await page.getByLabel('Message').fill('Hello, world!');
            await page.getByRole('button', { name: 'Submit'}).click();
            
            await page.getByRole('button', { name: 'Back'}).click();
            await expect(page.getByLabel('Name')).toHaveValue('');
            await expect(page.getByLabel('Email')).toHaveValue('');
            await expect(page.getByLabel('Message')).toHaveText('');

            await page.getByRole('button', { name: 'Close'}).click();
            await expect(page.locator('#pum-674')).toBeHidden();
        });
            
        
    });

    test('Simple Table', async ({ page }) => {

        await test.step('Go to tables', async () => {
            const goToTables = page.getByRole('link', { name: 'Tables'});
            await goToTables.click();
            await expect(page.getByRole('heading', { name: 'Tables'})).toBeVisible(); //web-first проверка - ожидание, пока заголовок станет видимым. Это убирает зависимость от ожидания полной загрузки страницы
        });

        await test.step('Simple table', async () => {
            const simpleTable = page.locator('.wp-block-table table');
            const orangesRow = simpleTable.getByRole('row').filter({ hasText: 'Oranges'});
            await expect(orangesRow).toContainText('$3.99'); // Проходит, но ненадёжно - если цена станет, например, отрицательна, то тест пройдёт
            await expect(orangesRow.getByRole('cell')).toHaveText(['Oranges', '$3.99']); // Предпочтително. Спускаемся на уровень ниже, к ячейкам(<td>), toHaveText принимает массив со значениями ячеек и сравнивает с указанными

            const laptopRow = simpleTable.getByRole('row').filter({ hasText: 'Laptop' });
            await expect(laptopRow.getByRole('cell')).toHaveText(['Laptop', '$1200.00']);

            const marblesRow = simpleTable.getByRole('row').filter({ hasText: 'Marbles' });
            await expect(marblesRow.getByRole('cell')).toHaveText(['Marbles', '$1.25']);
        });
    });

    test('Sortable Table, Search positive test', async ({ page }) => {

        await test.step('Go to tables', async () => {
            const goToTables = page.getByRole('link', { name: 'Tables'});
            await goToTables.click();
            await expect(page.getByRole('heading', { name: 'Tables'})).toBeVisible(); //web-first проверка - ожидание, пока заголовок станет видимым. Это убирает зависимость от ожидания полной загрузки страницы
        });
        
        await test.step('Sortable table, Search positive test', async () => {
            const sortableTable = page.locator('#tablepress-1');
            const searchInput = page.getByLabel('Search:');
            const dataRow = sortableTable.locator('tbody tr');

            await searchInput.fill('United');
            await expect(dataRow).toHaveCount(2);
            await expect(dataRow).toContainText(['United States', 'United Kingdom']);
            await searchInput.clear();
            await expect(dataRow).toHaveCount(10);
        });
    });

    test('Sortable Table, Search negative test', async ({ page }) => {
        await test.step('Go to tables', async () => {
            const goToTables = page.getByRole('link', { name: 'Tables'});
            await goToTables.click();
            await expect(page.getByRole('heading', { name: 'Tables'})).toBeVisible(); //web-first проверка - ожидание, пока заголовок станет видимым. Это убирает зависимость от ожидания полной загрузки страницы
        });

        await test.step('Sortable table, search negative', async () => {
            const sortableTable = page.locator('#tablepress-1');
            const searchInput = page.getByLabel('Search:');
            const dataRow = sortableTable.locator('tbody tr');

            await searchInput.fill('dqwdqwd');
            await expect(dataRow).toHaveText('No matching records found');
            await expect(page.getByRole('status')).toContainText('Showing 0');
            await searchInput.clear();
        });
    });

    test('Sortable table, Pagination', async ({ page }) => {

        await test.step('Go to tables', async () => {
            const goToTables = page.getByRole('link', { name: 'Tables'});
            await goToTables.click();
            await expect(page.getByRole('heading', { name: 'Tables'})).toBeVisible(); //web-first проверка - ожидание, пока заголовок станет видимым. Это убирает зависимость от ожидания полной загрузки страницы
        });

        await test.step('Sortable table, Pagination', async () => {
            const sortableTable = page.locator('#tablepress-1');
            const dataRow = sortableTable.locator('tbody tr');
            const previousButton = page.getByRole('link', { name: 'Previous'});
            const nextButton = page.getByRole('link', { name: 'Next'});

            await expect(previousButton).toBeDisabled();
            // цикл лишний, проверка пагинации и без него
            for (let i = 1; i <= 3; i++ ) {
                if (i === 2) {
                    await expect(page.getByRole('status')).toContainText('Showing 11 to 20');
                    await expect(dataRow).toHaveCount(10);
                }
                if (i === 3) {
                    await expect(page.getByRole('status')).toContainText('Showing 21 to 25');
                    await expect(dataRow).toHaveCount(5);
                    await expect(nextButton).toBeDisabled();
                    break;
                }
                await nextButton.click();
            }
        });
    });

    test('Sortable table, size of table', async ({ page }) => {

        await test.step('Go to tables', async () => {
            const goToTables = page.getByRole('link', { name: 'Tables'});
            await goToTables.click();
            await expect(page.getByRole('heading', { name: 'Tables'})).toBeVisible(); //web-first проверка - ожидание, пока заголовок станет видимым. Это убирает зависимость от ожидания полной загрузки страницы
        });

        await test.step('Sortable table, size of table', async () => {
            const valuesPerPage = page.getByRole('combobox', { name: 'entries per page'});
            const previousButton = page.getByRole('link', { name: 'Previous'});
            const nextButton = page.getByRole('link', { name: 'Next'});
            const sortableTable = page.locator('#tablepress-1');
            const dataRow = sortableTable.locator('tbody tr');

            await valuesPerPage.selectOption('25');
            await expect(dataRow).toHaveCount(25);
            await expect(previousButton).toBeDisabled();
            await expect(nextButton).toBeDisabled();

            await valuesPerPage.selectOption('50');
            await expect(dataRow).toHaveCount(25);
            await expect(previousButton).toBeDisabled();
            await expect(nextButton).toBeDisabled();

            await valuesPerPage.selectOption('100');
            await expect(dataRow).toHaveCount(25);
            await expect(previousButton).toBeDisabled();
            await expect(nextButton).toBeDisabled();
        });

    });

    test('Sortable table, sorting', async ({ page }) => {
        await test.step('Go to tables', async () => {
            const goToTables = page.getByRole('link', { name: 'Tables'});
            await goToTables.click();
            await expect(page.getByRole('heading', { name: 'Tables'})).toBeVisible(); //web-first проверка - ожидание, пока заголовок станет видимым. Это убирает зависимость от ожидания полной загрузки страницы
        });

        await test.step('Sorting', async () => {
            const sortableTable = page.locator('#tablepress-1');
            const dataRow = sortableTable.locator('tbody tr');
            const rankSort = sortableTable.getByRole('button', { name: 'Rank'});
            const countrySort = sortableTable.getByRole('button', { name: 'Country'});
            const populationSort = sortableTable.getByRole('button', { name: 'Population (million)'});
            //Для большей уверенности добавить проверку по атрибуту aria-ascending
            await rankSort.click();
            await expect(dataRow.first()).toContainText('India');
            await rankSort.click();
            await expect(dataRow.first()).toContainText('South Africa');

            await countrySort.click();
            await expect(dataRow.first()).toContainText('Bangladesh');
            await countrySort.click();
            await expect(dataRow.first()).toContainText('Vietnam');

            await populationSort.click();
            await expect(dataRow.first()).toContainText('South Africa');
            await populationSort.click();
            await expect(dataRow.first()).toContainText('India');
        });
    });



    
