# Explore our School — значения с bryanston.co.uk (app.min.css + HTML)

## Источник
- Главная: https://www.bryanston.co.uk/
- Стили: info/bryanston-school-app.min.css (тема Fhoke)
- Классы на сайте: `.specialisms`, `.specialisms__item`, `.specialisms__item-inner`, `.specialisms__item-img`, `.specialisms__item-title`, `.section-inset`, `.pv-medium`

## Структура на сайте
- **Layout:** Flexbox (`display: flex; flex-wrap: wrap`), не CSS Grid. 4 равные карточки в ряд на десктопе.
- **Заголовок:** h2 > span.h3 «Explore our school»
- **Карточки:** History of Bryanston, The Bryanston Method, Admissions, Virtual Tour (порядок)
- **Структура карточки:** изображение сверху, заголовок снизу (margin-top: 15px). Нет оверлея на изображении.

## Сетка (flexbox)

| Breakpoint | Ширина карточки | margin-left (между) | margin-top (ряды 2+) |
|------------|-----------------|---------------------|----------------------|
| min-width: 1961px | calc((100% - 78px) / 4) | 26px | 80px |
| 1025px–1960px | 23.94% | 1.41% | 60px |
| 671px–1024px | 49.3% | 1.41% | 20px |
| 376px–670px | 48.59% | 2.82% | 20px |
| max-width: 375px | 100% | 0 | 25px |

**Gap-эквивалент для CSS Grid:** column-gap 26px (desktop XL), row-gap 60px (1025–1960) / 80px (1961+). На планшете/мобиле: 20px row-gap.

## Отступы секции (pv-medium)
| Breakpoint | padding-top | padding-bottom |
|------------|-------------|----------------|
| min-width: 1961px | 160px | 160px |
| 1025px–1960px | 120px | 120px |
| 671px–1024px | 100px | 100px |
| max-width: 670px | 60px | 60px |

## Заголовок секции
- Класс: `.h3` внутри h2 → font-size как h3.
- Выравнивание: по контексту section (центр или left — уточнить визуально).

## Карточка
- **border-radius:** 0 (Fhoke: border-radius: 0 по умолчанию).
- **Изображение:** `.specialisms__item-img` — position: relative; overflow hidden. Соотношение ~598×698 (примерно 6:7).
- **Оверлей на сайте:** нет. Вместо оверлея — белая полоса при hover (::before, height 50px, transform: scaleY(1)).

## Hover-эффекты
- `.specialisms__item-img::before`: белая полоса снизу, по умолчанию `transform: scaleY(0)`, при hover `scaleY(1)`.
- `.specialisms__item-title`: при hover `font-family: "big-caslon-fb", serif; transform: translateY(-50px)`.
- **Transition:** `transform ease .4s` для ::before и title.

## Типографика заголовка карточки
- `.specialisms__item-title.txt-large`: font-size 26px (1.625rem) на desktop; 16px (1rem) на max-width: 670px.
- display: flex; align-items: center; justify-content: space-between (стрелка справа).

## Итог для нашей вёрстки (адаптация под overlay-дизайн из ТЗ)

ТЗ требует «карточка с фоновым изображением и заголовком» (текст поверх). Оригинал — заголовок под изображением. Для pixel-perfect по **сетке и отступам** используем:

| Параметр | Значение |
|----------|----------|
| gap (desktop) | 26px column, 60px row |
| gap (mobile) | 20px |
| padding секции | var(--spacing-xl) или 60px/100px/120px по breakpoints |
| grid-template-columns (desktop) | repeat(4, 1fr) |
| grid-template-columns (tablet) | repeat(2, 1fr) |
| grid-template-columns (mobile) | 1fr |
| border-radius карточки | 0 |
| Оверлей (если overlay-вариант) | rgba(24, 28, 41, 0.4) — #181c29 + opacity |
| Hover scale изображения | 1.05 (как entry-card) или 1.08 |
| Transition | 0.4s ease (--transition-slow) |
