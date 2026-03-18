# Значения разделителей и типографики с bryanston.co.uk (из app.min.css)

Источник: `https://www.bryanston.co.uk/wp-content/themes/bryanston-school/dist/css/app.min.css`  
Получено через MCP fetch исходного кода страницы и CSS темы.

---

## Разделители (Dividers)

### Стандартная линия разделения контента
- **Цвет линии:** `rgba(24, 28, 41, .2)` (не 0.1 — на сайте используется 0.2)
- **Толщина:** `1px`
- **Примеры в CSS:**
  - `.gallery-post__side` — `margin-top: 40px; padding-top: 40px; border-top: 1px solid rgba(24, 28, 41, .2)`
  - `.gallery-post__side-extra` — `border-top: 1px solid rgba(24, 28, 41, .2)`
  - `.link-cards__item-txt` — `margin-top: 20px; padding-top: 20px; border-top: 1px solid #181c29` (сплошной цвет в другом контексте)

### Декоративные линии (divide-top / divide-bottom)
- Псевдоэлементы `::before` / `::after`: `width: 1px`, `background: #181c29`
- На тёмном фоне (`.bg-black`, `.section-bg--black`): `background-color: #fff`

### Divide-subtitle (подзаголовок с линиями)
- `border-top: 1px solid #181c29; border-bottom: 1px solid #181c29` (тёмная тема)
- Вариант на светлом: `border-top/bottom: 1px solid #e7e7e7`
- `padding: 35px 0 30px` / `padding: 20px 0` (в зависимости от breakpoint)
- Шрифт: Arial, font-weight: 700, uppercase, letter-spacing: .075em

**Рекомендация для токенов:**
- `--color-divider`: `rgba(24, 28, 41, 0.2)` (обновить с 0.1 на 0.2)
- `--color-divider-inverse`: `rgba(255, 255, 255, 0.2)` или `#fff` — по контексту на сайте для тёмных блоков используется сплошной белый в псевдоэлементах

---

## Типографика, общая для мелких меток (иконки, даты, категории)
- **font-family:** `"Arial", sans-serif`
- **font-weight:** 400 (icon-link, roll-link, gallery-post__side-date) или 700 (divide-subtitle)
- **text-transform:** uppercase
- **letter-spacing:** `.075em` (не 0.05em)
- **font-size:** 12px / 0.75rem (часто), 11px / 0.6875rem (мелкий breakpoint), 14px / 0.875rem (крупнее)

Классы с такой типографикой: `.icon-link`, `.roll-link`, `.gallery-post__side-date`, `.blog-features__post-date`, `.divide-subtitle`, `.link-list__item-subtitle` и др.

---

## Бейджи категорий (Tags & Badges)
В минифицированном CSS темы не найден отдельный класс вида `.badge` или `.category-pill` с характерными признаками (padding + border-radius: 999px + фон). Карточки новостей на главной используют блок `.flickity--card .flickity__item`; метки категорий могут формироваться через другой компонент или инлайн-стили.

Для pixel-perfect бейджей по ТЗ 3.3 рекомендуется:
- **letter-spacing:** `0.075em` (как на сайте для uppercase мелкого текста)
- **font-size:** `12px` / `0.75rem` (как у .icon-link, .gallery-post__side-date)
- Остальные параметры (padding, border-radius: 999px, font-weight: 700) оставить по спецификации и при необходимости уточнить вручную в DevTools по элементу категории в блоке «Latest News».

---

## Путь к основному CSS темы
```
https://www.bryanston.co.uk/wp-content/themes/bryanston-school/dist/css/app.min.css
```
Подключается в HTML как:  
`<link rel='stylesheet' id='bryanston-school-css' href='...dist/css/app.min.css?ver=...' />`
