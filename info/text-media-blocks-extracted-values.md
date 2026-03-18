# Text & Media Blocks — значения с bryanston.co.uk (план 5.3)

## Источник
- Главная: https://www.bryanston.co.uk/
- Стили: info/bryanston-school-app.min.css (тема Fhoke)
- Спецификация: info/general.md (блоки 3 и 4)

## Порядок блоков на главной
1. **The Bryanston Method** (сначала)
2. **Meet our Head** (второй)

На мобильных медиаконтент должен отображаться **над** текстом в обоих блоках.

---

## Общие значения (оба блока)

| Параметр | Значение | Примечание |
|----------|----------|------------|
| Breakpoint десктоп | 1025px | Совпадает с grid.css (col-lg-*) |
| Gap между колонками | 24px (var(--grid-gap)) | Стандартный gap сетки |
| Выравнивание по вертикали | align-items: center | Текст по центру относительно медиа |
| Фон секции | #ffffff (var(--color-bg-base)) | Белый фон |
| Отступы секции padding-top/bottom | 3rem / 5rem | var(--spacing-xl), var(--spacing-xxl) — по ритму entry-points |

---

## Блок «The Bryanston Method»

| Параметр | Значение |
|----------|----------|
| Пропорции колонок (десктоп) | Текст 7, медиа 5 (text col-lg-7, media col-lg-5) |
| В DOM на сайте | Текст первый, медиа второй (визуально текст слева, медиа справа) |
| Мобильный order | Медиа сверху: .text-media-block__media-col { order: -1 } до 1025px |
| Отступы content-wrapper (десктоп) | padding-left: 2rem (var(--spacing-lg)) — отступ текста от границы колонки |
| Медиа aspect-ratio | 4 / 5 (вертикальное изображение/превью) |
| Медиа border-radius | 0 (как в теме Fhoke) |
| Заголовок H2 | font-size: var(--font-size-h2), line-height: 1.2, color: var(--color-text-primary), margin-bottom: var(--spacing-md) |
| Вводный абзац | Не используется в первом блоке (один объёмный параграф) |
| Основной текст | font-size: var(--font-size-body), line-height: 1.5, color: var(--color-text-secondary) |
| Кнопка | Нет в первом блоке (только текст) |

---

## Блок «Meet our Head»

| Параметр | Значение |
|----------|----------|
| Пропорции колонок (десктоп) | Медиа 5, текст 7 (media col-lg-5, text col-lg-7) |
| В DOM на сайте | Медиа первый (портрет слева), текст второй |
| Мобильный order | Медиа уже первая в DOM — сверху; order не меняем |
| Отступы content-wrapper (десктоп) | padding-left: 2rem (var(--spacing-lg)) |
| Медиа aspect-ratio | 4 / 5 (портрет) |
| Медиа border-radius | 0 |
| Заголовок H2 | font-size: var(--font-size-h2), line-height: 1.2, color: var(--color-text-primary), margin-bottom: var(--spacing-md) |
| Вводный абзац (цитата) | font-size: 1.25rem, font-weight: 600, line-height: 1.5, color: var(--color-brand-blue) |
| Основной текст | font-size: var(--font-size-body), line-height: 1.5, color: var(--color-text-secondary) |
| Кнопка «Read more» | .btn .btn--primary; margin-top из справки — var(--spacing-md) |

---

## Итог для вёрстки

- Секция: padding-top var(--spacing-xl), padding-bottom var(--spacing-xxl), background var(--color-bg-base).
- Сетка: align-items: center, gap из .grid (24px).
- content-wrapper: на десктопе padding-left var(--spacing-lg); при max-width: 1024px padding-left 0, padding-top var(--spacing-md).
- media-wrapper: aspect-ratio 4/5, overflow hidden, border-radius 0; image object-fit cover.
- Типографика: заголовок — var(--font-size-h2); lead — 1.25rem, 600, var(--color-brand-blue); текст — var(--color-text-secondary).
