# Beyond Bryanston — значения с bryanston.co.uk

Ориентиры для pixel-perfect вёрстки. Источник: главная bryanston.co.uk, HTML-структура `.section-quote-slider`, `.flickity--quote`, `.flickity__item`.

---

## Структура на сайте

- **Секция:** `.section-quote-slider section-bg--black` (тёмный фон #181c29)
- **Контейнер:** `.section-inset` (внутренние отступы)
- **Слайдер:** `.flickity.flickity--quote.flickity--count-4` (Flickity JS)
- **Слайд:** `.flickity__item` > blockquote > `.flickity__item-subtitle`, `.flickity__item-quote`, footer > cite > `.person`

---

## Ширина карточек и gap

| Breakpoint | Ширина карточки | Gap | Карточек видно |
|------------|-----------------|-----|----------------|
| Mobile (≤670px) | 85% (с peek ~15%) | 20px | 1 + peek |
| Tablet (671–1024px) | calc(50% - 10px) | 20px | 2 |
| Desktop (1025px+) | calc(33.333% - 14px) | 20px | 3 |

**Peek на мобильных:** видимая часть следующей карточки ~15% для подсказки скролла.

---

## Отступы секции

- **padding-top/bottom:** по аналогии с section--large: 60px (671px), 100px (1025px), 120px (1961px)
- **section-inset:** горизонтальные отступы как у .container

---

## Типографика цитаты

- **font-family:** "big-caslon-fb", serif (--font-family-primary)
- **font-size:** 1.5rem (24px) — блок цитаты на премиальных сайтах
- **font-style:** italic (big-caslon-fb имеет italic в typekit)
- **line-height:** 1.4
- **color:** var(--color-text-primary) на белом фоне карточки

---

## Блок автора (.person)

- **Изображение:** 86×100px (из HTML width/height)
- **Для круглого аватара:** 60×60 или 86×86 (object-fit cover, border-radius 50%)
- **Имя:** font-weight 700, font-size 1.125rem
- **Роль:** font-size var(--font-size-small), color var(--color-text-secondary)

---

## Внутренние отступы карточки

- **padding:** 24px (var(--spacing-lg)) или 32px (var(--spacing-xl)) — по аналогии с news-card (20px)
