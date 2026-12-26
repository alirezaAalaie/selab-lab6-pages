# SE Lab 6 — Static Site (GitHub Pages)

وب‌سایت ایستای بخش ۶ آزمایشگاه مهندسی نرم‌افزار (CI/CD)، ساخته‌شده با **React + Vite + HashRouter** و آماده انتشار روی **GitHub Pages** با مسیر پایه `/selab-lab6-pages/`.

## دستورات

```bash
npm ci
npm run lint
npm run test:unit
npm run build
npm run test:e2e
```

## ساختار استقرار

فایل `.github/workflows/pages.yml` روی `push` به شاخه `main` (و `workflow_dispatch`) اجرا می‌شود:
1. `build`: نصب وابستگی‌ها، `lint`، تست واحد (`Vitest`)، ساخت خروجی ایستا (`dist/`)، تست E2E (`Playwright` روی `dist/` واقعی) و آپلود آرتیفکت Pages.
2. `deploy`: انتشار خودکار روی محیط `github-pages`.
