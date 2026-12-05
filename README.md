# Сайт-визитка ИП (бухгалтерские услуги, Беларусь)

Одностраничный сайт-визитка на **Astro 5 + Tailwind CSS v4** с деплоем на
**GitHub Pages**. Весь контент — заглушки (placeholder), готов к замене на
реальные данные.

## Технологии

- **Astro 5** — генератор статики (без React/Vue), быстрая загрузка
- **Tailwind CSS v4** — стили, брендовая палитра (тёмно-синий + зелёный)
- **Web3Forms** — обработка формы заявки (без сервера)
- **GitHub Actions** — автодеплой на GitHub Pages

## Локальный запуск

Требуется Node.js 18.17+ (рекомендуется 20/22) и pnpm 10.4+.

```bash
pnpm install
pnpm dev        # http://localhost:4321/Site_Tsipes/
pnpm build      # сборка в ./dist
pnpm preview    # предпросмотр собранной версии
```

> Из-за настройки `base: '/Site_Tsipes/'` локальный сервер отдаёт сайт по
> адресу `http://localhost:4321/Site_Tsipes/`.

## Где менять контент

**Всё содержимое сайта находится в одном файле: [`src/data/site.ts`](src/data/site.ts).**

- ФИО, контакты, реквизиты (УНП, банк)
- Тексты секций, услуги, цены, FAQ, отзывы
- Ключ Web3Forms (поле `form.web3formsKey`)

Структура сайта (секции) — в [`src/pages/index.astro`](src/pages/index.astro),
вёрстка секций — в [`src/components/`](src/components/).

## Что нужно сделать перед публикацией

1. **`astro.config.mjs`** — замените `SITE` на `https://ВАШ-ЛОГИН.github.io`
   и при необходимости `BASE` на имя вашего репозитория
   (например `/my-site/`).
2. **`src/data/site.ts`** — замените контакты, ФИО, реквизиты и тексты на
   реальные.
3. **Форма** — получите бесплатный ключ на <https://web3forms.com> и вставьте
   его в `form.web3formsKey` в `src/data/site.ts`.

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub и запушьте этот проект в ветку `main`.
2. В настройках репозитория: **Settings → Pages → Source** выберите
   **GitHub Actions**.
3. Пуш в `main` автоматически соберёт и опубликует сайт (workflow
   [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

Сайт будет доступен по адресу `https://ВАШ-ЛОГИН.github.io/ИМЯ-РЕПОЗИТОРИЯ/`.

## Структура проекта

```
├── .github/workflows/deploy.yml   # автодеплой на GitHub Pages
├── public/                        # статические файлы (favicon, robots, og-image)
├── src/
│   ├── components/                # секции и переиспользуемые компоненты
│   ├── data/site.ts               # ★ весь контент сайта
│   ├── layouts/BaseLayout.astro   # <head>, SEO, JSON-LD
│   ├── pages/index.astro          # сборка страницы
│   └── styles/global.css          # Tailwind + палитра
├── astro.config.mjs               # site/base, интеграция Tailwind
└── package.json
```
