import { test, expect } from '../fixtures/pages.fixtures'


test.beforeEach(async ({ tablesPages }) => {
    await tablesPages.open();
});

test('Simple table', async ({ tablesPages }) => {
    await expect(tablesPages.orangeRow.getByRole('cell')).toHaveText(['Oranges', '$3.99']);
    await expect(tablesPages.laptopRow.getByRole('cell')).toHaveText(['Laptop', '$1200.00']);
    await expect(tablesPages.marblesRow.getByRole('cell')).toHaveText(['Marbles', '$1.25'])
});

test('Sortable table, позитив тест поиска', async ({ tablesPages }) => {
    await tablesPages.search('United');
    await expect(tablesPages.dataRows).toHaveCount(2);
    await expect(tablesPages.dataRows).toContainText(['United States', 'United Kingdom']);
    await tablesPages.clearSearch();
    await expect(tablesPages.dataRows).toHaveCount(10);
});

test('Sortable table, негатив тест поиска', async ({ tablesPages }) => {
    await tablesPages.search('qwdqeq');
    await expect(tablesPages.dataRows).toHaveText('No matching records found');
    await expect(tablesPages.searchStatus).toContainText('Showing 0');
});

test('Sortable table, пагинация', async ({ tablesPages }) => {
    await expect(tablesPages.previousButton).toBeDisabled();

    await tablesPages.nextPage();
    await expect(tablesPages.dataRows).toHaveCount(10);
    await expect(tablesPages.searchStatus).toContainText('Showing 11 to 20');

    await tablesPages.nextPage();
    await expect(tablesPages.dataRows).toHaveCount(5);
    await expect(tablesPages.searchStatus).toContainText('Showing 21 to 25');
    await expect(tablesPages.nextButton).toBeDisabled();

    await tablesPages.previousPage();
    await expect(tablesPages.dataRows).toHaveCount(10);
    await expect(tablesPages.searchStatus).toContainText('Showing 11 to 20');

    await tablesPages.previousPage();
    await expect(tablesPages.dataRows).toHaveCount(10);
    await expect(tablesPages.searchStatus).toContainText('Showing 1 to 10');
    await expect(tablesPages.previousButton).toBeDisabled();
});

test('Sortable table, размер таблицы',  async ({ tablesPages }) => {
    await tablesPages.selectEntriesPage('25');
    await expect(tablesPages.dataRows).toHaveCount(25);
    await expect(tablesPages.nextButton).toBeDisabled();
    await expect(tablesPages.previousButton).toBeDisabled();

    await tablesPages.selectEntriesPage('50');
    await expect(tablesPages.dataRows).toHaveCount(25);
    await expect(tablesPages.nextButton).toBeDisabled();
    await expect(tablesPages.previousButton).toBeDisabled();

    await tablesPages.selectEntriesPage('100');
    await expect(tablesPages.dataRows).toHaveCount(25);
    await expect(tablesPages.nextButton).toBeDisabled();
    await expect(tablesPages.previousButton).toBeDisabled();
});

test('Sortable table, сортировка', async ({ tablesPages }) => {
    await tablesPages.rankSorting();
    await expect(tablesPages.firstRow).toContainText('India');
    await tablesPages.rankSorting();
    await expect(tablesPages.firstRow).toContainText('South Africa');

    await tablesPages.countrySorting();
    await expect(tablesPages.firstRow).toContainText('Bangladesh');
    await tablesPages.countrySorting();
    await expect(tablesPages.firstRow).toContainText('Vietnam');

    await tablesPages.populationSorting();
    await expect(tablesPages.firstRow).toContainText('South Africa');
    await tablesPages.populationSorting();
    await expect(tablesPages.firstRow).toContainText('India');
});