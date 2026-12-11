import {test, expect} from '../fixtures/pages.fixtures';


test.beforeEach(async ({ calendarPage }) => {
    await calendarPage.open();
});

test('Calendar, прошедшая дата', async ({ calendarPage }) => {
    await calendarPage.openCalendar();
    await expect(calendarPage.dateTable).toBeVisible();

    await calendarPage.setPastDate('2025', 'June');
    await calendarPage.dateTable.getByRole('button', { name: /Jun 15 2025/}).click();
    await expect(calendarPage.dateInput).toHaveValue('2025-06-15');

})

test('Calendar, будущая дата', async ({ calendarPage }) => {
    await calendarPage.openCalendar();
    await expect(calendarPage.dateTable).toBeVisible();

    await calendarPage.setFutureDate('2027', 'June');
    await calendarPage.dateTable.getByRole('button', { name: /Jun 15 2027/}).click();
    await expect(calendarPage.dateInput).toHaveValue('2027-06-15');
});