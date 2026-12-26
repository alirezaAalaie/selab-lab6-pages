import InfoCard from '../components/InfoCard.jsx';

const STAGES = [
  {
    tag: 'مرحله ۱',
    title: 'نصب وابستگی‌ها و Lint',
    description:
      'نصب دقیق پکیج‌ها با npm ci و بررسی کیفیت کدهای جاوااسکریپت و JSX با ESLint.',
  },
  {
    tag: 'مرحله ۲',
    title: 'اجرای تست‌های واحد',
    description:
      'تست رفتار کامپوننت‌های Navbar و InfoCard در محیط jsdom با Vitest و React Testing Library.',
  },
  {
    tag: 'مرحله ۳',
    title: 'ساخت خروجی ایستا',
    description:
      'اجرای vite build با مسیر پایه /selab-lab6-pages/ و تولید پوشه نهایی dist/.',
  },
  {
    tag: 'مرحله ۴',
    title: 'تست سرتاسری (E2E)',
    description:
      'سرو کردن پوشه واقعی dist/ و بررسی ناوبری میان همه صفحات توسط Playwright در Chromium.',
  },
  {
    tag: 'مرحله ۵',
    title: 'انتشار در GitHub Pages',
    description:
      'آپلود آرتیفکت dist/ با upload-pages-artifact و استقرار آن توسط job مجزای deploy-pages.',
  },
];

export default function PipelinePage() {
  return (
    <section className="page">
      <div className="page-header">
        <h1>معماری پایپ‌لاین</h1>
        <p>
          جریان کاری GitHub Actions در فایل <code>.github/workflows/pages.yml</code> از دو job
          اصلی <code>build</code> و <code>deploy</code> با کمترین سطح دسترسی تشکیل شده است.
        </p>
      </div>
      <div className="card-grid">
        {STAGES.map((stage) => (
          <InfoCard
            key={stage.title}
            tag={stage.tag}
            title={stage.title}
            description={stage.description}
          />
        ))}
      </div>
    </section>
  );
}
