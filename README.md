# Sprinters UI

Односторінковий сайт профілю перевізника. Зібраний на React із Vite, стилі – Tailwind та кастомні компоненти shadcn/ui.

## Стек

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Radix primitives + shadcn/ui
- TanStack Query

## Як запустити

```sh
npm install
npm run dev
```

За замовчуванням dev-сервер стартує на `http://localhost:8080/` (якщо порт зайнятий, Vite підбере інший).

### Продакшн-білд

```sh
npm run build
npm run preview
```

Проєкт готовий до деплою на Vercel (статичний `dist/`). Env-файли підхоплює Vite (`import.meta.env`).
