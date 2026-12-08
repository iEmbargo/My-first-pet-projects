---
name: pw-refactor-ts-pom
description: >-
  Пошаговый рефакторинг плоских JS-тестов в архитектуру Page Object Model (POM) и миграция на TypeScript + Fixtures.
  Активируй этот скилл, когда пользователь хочет перевести проект или отдельный тест с JavaScript на TypeScript,
  создать класс Page Object, настроить tsconfig.json или изучить кастомные фикстуры Playwright (test.extend).
---

# Переход на TypeScript, Page Object Model (POM) и Fixtures

Этот скилл помогает плавно и без стресса вырастить учебный проект из одного `.spec.js` файла в взрослую архитектуру AQA-фреймворка на **TypeScript**, которую требуют в вакансиях.

## Главный принцип миграции
Playwright из коробки понимает TypeScript без сложной сборки! Старые тесты `.spec.js` и новые `.spec.ts` могут **спокойно жить и запускаться одновременно** в одном репозитории. Поэтому переводить проект нужно **по одной странице за раз**, не ломая уже работающие тесты.

---

## Пошаговый маршрут обучения (4 этапа)

Вести пользователя по этим этапам последовательно:

### Этап 1. Подготовка окружения TypeScript (Без переписывания старых файлов)
1. Установка `typescript` в `devDependencies` (`npm install -D typescript`).
2. Создание минимального и строгого `tsconfig.json` (`"strict": true`, `"noEmit": true`), чтобы команда `npx tsc --noEmit` проверяла типы во всём проекте.
3. Добавление удобных скриптов в `package.json`:
   - `"test": "playwright test"`
   - `"test:ui": "playwright test --ui"`
   - `"typecheck": "tsc --noEmit"`
4. Настройка `baseURL: 'https://practice-automation.com'` в конфиге Playwright.

### Этап 2. Первый Page Object класс на TypeScript (`pages/<Name>Page.ts`)
Объясни правила чистого Page Object по эталону [pom_fixture_example.ts](./examples/pom_fixture_example.ts):
1. **Локаторы объявляются как `readonly` поля класса** с типом `Locator` и инициализируются в `constructor(readonly page: Page)`.
2. **Методы описывают действия пользователя** (`open()`, `submitContactForm(...)`, `openSimpleModal()`), а не низкоуровневые клики.
3. **Разделение ответственности (Где писать `expect`?):**
   - Бизнес-проверки теста лучше оставлять в самом файле `.spec.ts` (чтобы читатель теста сразу видел `Assert`), обращаясь к публичным `readonly` локаторам Page Object, либо выносить в явно названные методы `expectModalClosed()`.

### Этап 3. Подключение кастомных фикстур (`fixtures/pages.fixture.ts`)
Покажи, почему в современном Playwright вместо `const modalsPage = new ModalsPage(page)` в каждом тесте используют `test.extend`:
- Тест просто запрашивает готовую страницу в аргументах: `test('Simple modal', async ({ modalsPage }) => { ... })`.

### Этап 4. Верификация после каждого шага
После создания или рефакторинга любого `.ts` файла обязательно проверяй два условия:
1. Проверка типов: `npx tsc --noEmit` (0 ошибок компилятора TypeScript).
2. Прогон нового теста: `npx playwright test <новый_файл.spec.ts> --project=chromium`.
