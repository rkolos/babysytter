# Subject / Editorial Pages — значения для pixel-perfect вёрстки

Ориентиры для страниц академических дисциплин (English, History и т.д.). Источник: bryanston.co.uk/academic-subjects/english/, bryanston.co.uk/academic-subjects/history/. Снять точные значения через DevTools → Computed.

---

## Текстовая колонка

| Параметр | Значение | Примечание |
|----------|----------|------------|
| max-width | 75ch | 70–80 символов на строку для комфортного чтения |
| Альтернатива | ~720px | Если на сайте заданы px |

---

## Базовый текст (абзацы)

| Параметр | Значение | Переменная |
|----------|----------|------------|
| font-size | 1rem | var(--font-size-body) |
| line-height | 1.5 | var(--line-height-body) |
| margin-bottom | 1.5rem | var(--spacing-md) |
| color | #181c29 | var(--color-text-primary) |

---

## Заголовки H2, H3

| Параметр | Значение | Переменная |
|----------|----------|------------|
| margin-top | 2rem | var(--spacing-lg) |
| margin-bottom | 1rem | var(--spacing-sm) |
| font-family | big-caslon-fb | var(--font-family-primary) |

---

## Списки (ul, ol)

| Параметр | Значение | Переменная |
|----------|----------|------------|
| padding-left | 2rem | var(--spacing-lg) |
| margin-bottom | 1.5rem | var(--spacing-md) |
| li margin-bottom | 0.5rem | — |

---

## Pull Quote / Blockquote

| Параметр | Значение | Переменная |
|----------|----------|------------|
| margin | 3rem 0 | var(--spacing-xl) 0 |
| padding-left | 1.5rem | var(--spacing-md) |
| border-left | 3px solid var(--color-brand-yellow) | — |
| font-family (p) | big-caslon-fb | var(--font-family-primary) |
| font-size (p) | 2.125rem | var(--font-size-h3) |
| font-style (p) | italic | — |
| line-height (p) | 1.4 | — |
| color (p) | #181c29 | var(--color-brand-blue) |
| cite font-size | 0.875rem | var(--font-size-small) |
| cite font-weight | 700 | — |
| cite color | #595959 | var(--color-text-secondary) |

---

## Figure / Image (в тексте)

| Параметр | Значение | Примечание |
|----------|----------|------------|
| width (desktop) | 50% | float при min-width: 768px |
| margin-left (.align-right) | 2rem | var(--spacing-lg) |
| margin-right (.align-left) | 2rem | var(--spacing-lg) |
| margin-bottom | 1.5rem | var(--spacing-md) |
| border-radius | 0 | По теме Fhoke |

---

## Figcaption

| Параметр | Значение | Переменная |
|----------|----------|------------|
| font-size | 0.875rem | var(--font-size-small) |
| color | #595959 | var(--color-text-secondary) |
| margin-top | 0.5rem | — |
| font-style | italic | — |

---

## Lead text (вводный абзац)

| Параметр | Значение | Переменная |
|----------|----------|------------|
| font-size | 1.125rem | var(--font-size-body-lg) |
| line-height | 1.5 | — |
| color | #181c29 | var(--color-text-primary) |
