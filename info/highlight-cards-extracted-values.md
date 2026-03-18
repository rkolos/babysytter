# Значения блока «Learn more about our school» / Program Highlights (bryanston.co.uk)

Ориентиры для pixel-perfect вёрстки. Источник: bryanston-school-app.min.css (классы .cta-links, .img-links), главная bryanston.co.uk.

---

## Сетка и layout

- **Структура на сайте:** `.cta-links` — 4 карточки, 2 в ряд на desktop (width: 49.2957746479%).
- **Gap:** margin-left у чётных: 1.4084507042% (~1.41%).
- **Mobile:** 1 колонка, margin-top: 20px между карточками.

---

## Карточка (highlight-card)

- **border-radius:** 0 (Fhoke: border-radius: 0 по умолчанию).
- **box-shadow:** На сайте тени не выражены у cta-links; для визуальной глубины использовать многослойную тень по аналогии с news-card: `0 5px 10px rgba(0, 0, 0, 0.15), 0 10px 20px rgba(0, 0, 0, 0.08)`.
- **min-height:** cta-links использует flex; для крупных карточек — min-height: 400px (уточнить по Computed при инспекции).

---

## Контент и padding

- **cta-links__item-txt / cta-links__item-title padding:**
  - 1961px+: 50px
  - 1025–1960px: 40px
  - 671–1024px: 30px
  - ≤670px: 25px
- **Для highlight-card__content:** padding: 30px–50px по breakpoints (var(--spacing-xl) = 48px как база).

---

## Градиент оверлея

- **img-links** (аналогичный блок): `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0))` — сверху.
- **entry-card** (наш проект): `linear-gradient(to top, rgba(24, 28, 41, 0.8) 0%, rgba(24, 28, 41, 0) 50%)` — снизу.
- **Для highlight-card:** градиент снизу вверх для читаемости белого текста: `linear-gradient(to top, rgba(24, 28, 41, 0.85) 0%, rgba(24, 28, 41, 0) 60%)`.

---

## Типографика заголовка

- **img-links__item-title** (аналог): font-size по breakpoints — 52px (1961+), 42px (1025), 38px (671), 26px (670).
- **link-cards__item-title:** 14px (0.875rem) — мелкий вариант.
- **Для highlight-card__title:** крупный заголовок — var(--font-size-h3) или var(--font-size-h2), font-family: big-caslon-fb.

---

## Hover-эффекты

- **Изображение:** scale(1.05) — как entry-card, explore-card.
- **Карточка:** translateY(-4px), усиленная box-shadow.
- **Transition:** 0.25s–0.4s ease (--transition-normal / --transition-slow).
- **Action (Discover more):** по умолчанию opacity: 0, transform: translateY(10px); при hover — opacity: 1, transform: translateY(0).
