import { type Locator, type Page } from '@playwright/test';

export class TablesPage {
  readonly page: Page;
  readonly pageHeading: Locator;

  // --- 1. Simple Table ---
  readonly simpleTable: Locator;
  readonly simpleTableRows: Locator;
  readonly orangeRow: Locator;
  readonly laptopRow: Locator;
  readonly marblesRow: Locator;

  // --- 2. Sortable Table ---
  // TODO (Шаг 1): Объявите здесь readonly-поля с типом Locator для Sortable Table:
  readonly sortableTable: Locator;// - сама таблица (#tablepress-1) r
  readonly dataRows: Locator;// - строки данных (tbody tr)
  readonly searchInput: Locator;// - поле поиска (Search:)
  readonly searchStatus: Locator; // - статус-строка (role="status")
  readonly valuesPerPage: Locator;// - выпадающий список кол-ва записей (entries per page)
  readonly previousButton: Locator;
  readonly nextButton: Locator;// - блок пагинации и кнопки Previous / Next
  readonly rankSort: Locator;// - кнопки и заголовки сортировки (Rank, Country, Population)
  readonly countrySort: Locator;
  readonly populationSort: Locator;
  readonly firstRow: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Tables', exact: true });

    // Инициализация локаторов Simple Table (образец):
    this.simpleTable = page.locator('figure.wp-block-table table');
    this.simpleTableRows = this.simpleTable.getByRole('row');
    this.orangeRow = this.simpleTableRows.filter({hasText: 'Oranges'});
    this.laptopRow = this.simpleTableRows.filter({hasText:'Laptop'});
    this.marblesRow = this.simpleTableRows.filter({hasText:'Marbles'});

    // TODO (Шаг 2): Проинициализируйте локаторы Sortable Table здесь (не забудьте про скоупинг!)
    this.sortableTable = page.locator('#tablepress-1');
    this.dataRows = this.sortableTable.locator('tbody tr');
    this.searchInput = page.getByLabel('Search:');
    this.searchStatus = page.getByRole('status');
    this.valuesPerPage = page.getByRole('combobox', { name: 'entries per page'});
    this.nextButton = page.getByRole('link', { name: 'Next'});
    this.previousButton = page.getByRole('link', { name: 'Previous'});
    this.rankSort = this.sortableTable.getByRole('button', { name: 'Rank'});
    this.countrySort = this.sortableTable.getByRole('button', { name: 'Country'});
    this.populationSort = this.sortableTable.getByRole('button', { name: 'Population (million)'});
    this.firstRow = this.dataRows.first();
  }

  /**
   * Прямой переход на страницу таблиц (использует baseURL из playwright.config.js)
   */
  async open(): Promise<void> {
    await this.page.goto('/tables/', { waitUntil: 'domcontentloaded' });
  }

  /**
   * Возвращает ячейки (<td>) строки Simple Table для указанного товара
   */
  getSimpleTableItemCells(itemName: string): Locator {
    return this.simpleTableRows.filter({ hasText: itemName }).getByRole('cell');
  }

  // TODO (Шаг 3): Добавьте методы действий пользователя для Sortable Table, например:
  // - async search(query: string): Promise<void>
  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }
  // - async clearSearch(): Promise<void>
  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
  }
  // - async selectEntriesPerPage(value: '10' | '25' | '50' | '100'): Promise<void>
  async selectEntriesPage(value: '10' | '25' | '50' | '100'): Promise<void> {
    await this.valuesPerPage.selectOption(value);
  }

  async nextPage(): Promise<void> {
    await this.nextButton.click();
  }

  async previousPage(): Promise<void> {
    await this.previousButton.click();
  }

  async rankSorting(): Promise <void> {
    await this.rankSort.click();
  }

  async countrySorting(): Promise <void> {
    await this.countrySort.click();
  }

  async populationSorting(): Promise<void> {
    await this.populationSort.click();
  }
}
