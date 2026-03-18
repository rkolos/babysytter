# Значения блока «Latest News + Blogs» (bryanston.co.uk)

Ориентиры для pixel-perfect вёрстки. При расхождении — уточнять по вкладке Computed на главной bryanston.co.uk в блоке Latest News.

---

## Пропорции миниатюры

- **aspect-ratio:** 3/2 (по general.md: 16/9 или 3/2; для карточек ленты часто 3/2)

---

## Контентная часть карточки

- **padding контента:** 20px сверху/снизу, 0 или 20px по бокам (по link-cards__item-txt: margin-top 20px, padding-top 20px; для внутреннего блока с датой/тегом/заголовком принять 20px со всех сторон как базовое значение)
- **отступ между датой и тегом:** 8–10px (gap или margin)
- **отступ между тегом и заголовком:** 12–15px

---

## Типографика

- **Дата (.news-card__date):** font-size 12px (0.75rem), font-family Arial, font-weight 400, text-transform uppercase, letter-spacing 0.075em, line-height 1; color — вторичный текст (--color-text-secondary или #595959)
- **Заголовок (h3 / .news-card__link):** font-size по --font-size-h3 или меньше для карточки (на сайте карточки часто 1.125rem–1.25rem); line-height 1.2; color --color-text-primary (#181c29); hover — --color-brand-blue или акцент

---

## Тени и оформление

- **box-shadow карточки:** 0 5px 10px rgba(0, 0, 0, 0.15) (--shadow-sm) или уточнить по Computed
- **фон контента:** #ffffff (--color-bg-base)

---

## Интерактивность

- **translateY при hover:** 4px–6px вверх
- **scale изображения при hover:** 1.05
- **transition:** 0.25s–0.4s ease (--transition-normal / --transition-slow)
