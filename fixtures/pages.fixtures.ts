import { test as base, expect } from '@playwright/test';
import { TablesPage } from '../pages/TablesPage';
import { PopupsPage } from '../pages/PopupsPage';
import { FormFieldsPage } from '../pages/FormFieldsPage';
import { CalendarPage } from '../pages/CalendarPage';
import { ModalsPage } from '../pages/ModalsPage';
import { DelaysPage } from '../pages/DelaysPage';
import { SlidersPage } from '../pages/SlidersPage';

type MyFixtures = {
    tablesPages: TablesPage;
    popupPage: PopupsPage;
    formFieldsPage: FormFieldsPage;
    calendarPage: CalendarPage;
    modalsPage: ModalsPage;
    delaysPage: DelaysPage;
    slidersPage: SlidersPage;
};

export const test = base.extend<MyFixtures>({
    tablesPages: async ({ page }, use) => {
        const tablesPages = new TablesPage(page);

        await use(tablesPages);
    },
    popupPage: async ({ page }, use) => {
            const popupPage = new PopupsPage(page);
    
            await use(popupPage);
        },
    formFieldsPage: async ({ page }, use) => {
        const formFieldsPage = new FormFieldsPage(page);

        await use(formFieldsPage);
    },
    calendarPage: async ({ page }, use) => {
        const calendarPage = new CalendarPage(page);

        await use(calendarPage);
    },      
    modalsPage: async ({ page }, use) => {
        const  modalsPage = new ModalsPage(page);

        await use(modalsPage);
    },
    delaysPage: async ({ page }, use) => {
        const delaysPage = new DelaysPage(page);

        await use(delaysPage);
    },
    slidersPage: async ({ page }, use) => {
        const slidersPage = new SlidersPage(page);

        await use(slidersPage);
    }
});


export {expect};