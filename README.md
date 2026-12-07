# тест-insight

Учебный проект по вёрстке макета на React + TypeScript + Vite.

![Скриншот проекта](docs/preview.webp)

## Стек

- React
- TypeScript
- Vite

## Требования

- Node.js 20.19+ или 22.12+
- npm

## Как скачать проект

```bash
git clone https://github.com/CrazyDanon43/test-insight.git
cd test-insight
```

## Запуск

```bash
npm install
npm run dev
```

После запуска сайт доступен по адресу http://localhost:5173.

## Команды

- `npm run dev` — запуск dev-сервера
- `npm run build` — production-сборка в `dist/`
- `npm run preview` — просмотр production-сборки
- `npm run lint` — проверка oxlint

## Метрики

### Размер бандла

| Метрика | Значение | Как измерено |
|---|---:|---|
| JS, raw | 225 746 байт | `ls -l dist/assets/*.js` |
| JS, gzip | 69 870 байт | `gzip -c dist/assets/*.js \| wc -c` |
| CSS, raw | 14 174 байт | `ls -l dist/assets/*.css` |
| CSS, gzip | 3 518 байт | `gzip -c dist/assets/*.css \| wc -c` |

### Lighthouse

Production-сборка подавалась через `npm run preview -- --port 4173`. Отчёт сохранён в `metrics/lighthouse-mobile.json`.

| Метрика | Значение | Как измерено |
|---|---:|---|
| Performance | 99 | Lighthouse, mobile |
| Accessibility | 100 | Lighthouse, mobile |
| Best practices | 100 | Lighthouse, mobile |
| SEO | 100 | Lighthouse, mobile |
| FCP | 1.7 с | Lighthouse audit `first-contentful-paint` |
| LCP | 1.8 с | Lighthouse audit `largest-contentful-paint` |
| TBT | 0 мс | Lighthouse audit `total-blocking-time` |
| CLS | 0.001 | Lighthouse audit `cumulative-layout-shift` |

### Вывод

Lighthouse показывает 99 баллов за Performance и 100 за Accessibility, Best practices и SEO. LCP 1.8 с и CLS 0.001 укладываются в обычные пороги. CSS после сжатия занимает около 3.5 КБ.

## Разделы

- `#overview` — «Обзор»
- `#programs` — «Программы»
- `#research` — «Исследования»
- `#team` — «Команда»
- `#publications` — «Публикации»
- `#contact` — «Связаться»

Остальные разделы пока сделаны заглушками.
