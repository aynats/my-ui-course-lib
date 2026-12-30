# Работы по курсу "Дизайн-системы"

Домашние задания по курсу и рабочие коммиты с пар.

Стек: **TypeScript + React + Vite**, стили — **vanilla-extract**,
темы — через `ThemeProvider`, локализация — через `LocaleContext`.

## Что уже есть

- **Темы** — `ThemeProvider` на vanilla-extract: `theme.css.ts`, `[component].css.ts`,
  переопределение токенов через проп `tokens`.
- **`<Button>`** — варианты `fill` / `outline` / `text`, размеры `S` / `M` / `L`,
  плотность `default` / `compact`, иконки `startIcon` / `endIcon`,
  режим ссылки (`as="a"` + `href`), `disabled`, поддержка `ref`.
- **`<Calendar>`** — сетка месяца, навигация по месяцам, выбор даты,
  ограничения `minDate` / `maxDate` / `isDateDisabled`,
  клавиатурное управление, локали `ru-RU` / `en-US` / `ar-EG` (включая RTL).
- **Тесты** — Vitest + React Testing Library (jsdom), юнит- и компонентные.
- **Storybook** — истории, Controls, Actions, a11y, Autodocs и страницы Usage.

Legacy (не используется в актуальных компонентах):
`ThemeProviderOld.tsx`, CSS-модули, `variables.css`, DatePicker.

## Установка

Требуется Node.js 20.19+ (или 22.12+) — этого требует Vite 8 / Vitest 5.

```bash
npm install
```

## Запуск приложения
```bash
npm run dev
```
Все компоненты собраны в App.tsx — там же можно переключать тему
и локаль для календаря.

## Тесты

```bash
npm test           # алиас для test:unit — быстрый прогон в jsdom
npm run test:unit  # юнит- и компонентные тесты (jsdom)
npm run test:watch # watch-режим только для unit-проекта
```

### Покрытие:
```bash
npx vitest run --project unit --coverage
```

### Где лежат тесты:

- `src/components/Calendar/Calendar.utils.test.ts` — юнит-тесты утилиты `isDayDisabled` календаря.

- `src/components/Button/Button.test.tsx` — клик по кнопке вызывает `onClick`,
по `disabled` — нет; `type="button"` по умолчанию; рендер ссылки при `as="a"`.

- `src/components/Calendar/Calendar.test.tsx` — старт в ноябре, листание на декабрь,
выбор 15-го, и в колбэк приходит 15 декабря нужного года с обнулённым временем.

## Storybook
```bash
npm run storybook
```
Откроется на `http://localhost:6006`

Сборка статики:

```bash
npm run build-storybook
```

### Компоненты в Storybook
#### Components / Button
- Вкладка **Docs** — короткое описание, таблица пропсов (Autodocs).

- Вкладка **Usage** (`src/components/Button/Button.mdx`) — примеры использования:
базовое, варианты, размеры, плотность, иконки, `disabled`, ссылка,
темы/токены, `ref`, a11y.

- Истории: Default, Outline, Text, Disabled, WithStartIcon, Link.

- В **Controls** можно менять `variant`, `size`, `density`, `disabled`,
включать иконки (`showStartIcon` / `showEndIcon`), переключать `as` и `href`.

- В **Actions** видно вызов `onClick`.

#### Components / Calendar
- Вкладка **Docs** — описание, таблица пропсов по категориям
(Значения / События / Ограничения / Поведение / Оформление).

- Вкладка **Usage** (`src/components/Calendar/Calendar.mdx`) — как подключить
`ThemeProvider` и `LocaleContext`, как получить выбранную дату,
примеры для `ru-RU` / `en-US` / `ar-EG`, тёмная тема, ограничения дат.

- Истории: Default, WithoutSelectedDate, DateRestrictions,
DisabledDates, AutoFocus — все интерактивные: можно листать месяцы
и выбирать день.

- В **Actions** видно `onValueChange` и `onMonthChange`.


#### Общее
- Переключатели **темы** и **локали** — в тулбаре сверху (любая история оборачивается в `ThemeProvider` и `LocaleContext.Provider`).

- **A11y** — вкладка в панели снизу (аддон `@storybook/addon-a11y`).

- **Controls** и **Actions** — стандартные панели Storybook.

## Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | Дев-сервер Vite |
| `npm run build` | Сборка |
| `npm run lint` | ESLint |
| `npm run storybook` | Storybook на `:6006` |
| `npm run build-storybook` | Статическая сборка Storybook |
| `npm test` | Тесты (unit, jsdom) |
| `npm run test:watch` | Тесты в watch-режиме |
