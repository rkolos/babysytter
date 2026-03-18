# Hero Section — значения с bryanston.co.uk (app.min.css + snapshot)

## Источник
- Главная: https://www.bryanston.co.uk/
- Стили: info/bryanston-school-app.min.css (тема Fhoke)
- Классы на сайте: `.site-banner--media-selection-video`, `.site-banner__vid`, `.video__icon`, `.looping-vid`

## Высота блока
- На десктопе (min-width: 671px): `min-height: 100vh` (секция `.site-banner--media-selection`).
- Реализация: `min-height: 100vh` для .hero.

## Затемнение (оверлей)
- На сайте **нет отдельного слоя overlay** в CSS.
- Затемнение видео: `filter: brightness(0.8)` на `.site-banner--media-selection-video .site-banner__vid`.
- Для нашей разметки с `.hero__overlay`: оставить div для слоёв, задать `background: transparent` и применить `filter: brightness(0.8)` к `.hero__media`, либо задать оверлею эквивалент (например `rgba(0,0,0,0.2)` для лёгкого доп. затемнения). **Принято:** только `filter: brightness(0.8)` на видео, overlay без фона.

## Медиа (видео)
- `.site-banner__vid` / `.looping-vid video`: `width: 100%; height: 100%; position: absolute; top: 0; left: 0; object-fit: cover;` (+ filter выше).

## Заголовок H1 и контент
- Текстовый блок (section--small): `max-width: 910px` (desktop), на узких экранах 630px.
- Выравнивание: `.site-banner--img-w-txt .site-banner__content { text-align: center }`.
- Типографика H1 на сайте — флюидная (несколько брейкпоинтов); в variables.css уже есть `--font-size-h1: 5.125rem`. Использовать переменную; при необходимости добавить медиа для уменьшения на мобильных.

## Кнопка Play (.video__icon)
- **Desktop (min-width: 1025px):** 100px × 100px.
- **Tablet (671px–1024px):** 80px × 80px.
- **Mobile (max-width: 670px):** 50px × 50px.
- Позиция: по центру (top: 50%; left: 50%; transform: translate(-50%, -50%)).
- Hover: `.video:hover .video__icon circle` → `fill: #181c29`; `polygon` → `fill: #fff` (инверсия).
- Transition: `fill ease .3s`, `transform ease .275s`.

## Итог для нашей вёрстки
| Параметр | Значение |
|----------|----------|
| Высота hero | min-height: 100vh |
| Затемнение | filter: brightness(0.8) на .hero__media; .hero__overlay без фона или rgba(0,0,0,0.1) |
| max-width контента | 910px |
| Play кнопка (desktop) | 100×100px |
| Play кнопка (tablet) | 80×80px |
| Play кнопка (mobile) | 50×50px |
| Hover кнопки | circle fill #181c29, polygon fill #fff |
