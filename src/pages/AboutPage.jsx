import InfoCard from '../components/InfoCard.jsx';

const DETAILS = [
  {
    tag: 'فناوری‌ها',
    title: 'React + Vite + React Router',
    description:
      'معماری سبک و ماژولار همراه با مسیر‌یابی HashRouter تا بارگذاری مجدد مستقیم روی هر صفحه در GitHub Pages بدون خطای ۴۰۴ کار کند.',
  },
  {
    tag: 'مخزن مستقل',
    title: 'ساختار کاملاً جدا از پروژه اصلی',
    description:
      'این مخزن تنها شامل فایل‌های وب‌سایت ایستا، تست‌ها و workflow انتشار GitHub Pages است و هیچ پردازش سمت سروری ندارد.',
  },
  {
    tag: 'امنیت و دسترسی',
    title: 'اصل کمترین دسترسی (Least Privilege)',
    description:
      'سطح دسترسی پیش‌فرض روی contents: read تنظیم شده و دسترسی‌های pages: write و id-token: write تنها به job انتشار داده می‌شوند.',
  },
];

export default function AboutPage() {
  return (
    <section className="page">
      <div className="page-header">
        <h1>درباره پروژه</h1>
        <p>
          اطلاعات فنی و طراحی وب‌سایت ایستای بخش ۶ آزمایشگاه مهندسی نرم‌افزار (CI/CD).
        </p>
      </div>
      <div className="card-grid">
        {DETAILS.map((item) => (
          <InfoCard
            key={item.title}
            tag={item.tag}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
      <div className="links-box">
        <h2>پیوندهای مفید</h2>
        <ul>
          <li>
            <a href="https://pages.github.com/" target="_blank" rel="noreferrer">
              مستندات GitHub Pages
            </a>
          </li>
          <li>
            <a href="https://vite.dev/guide/static-deploy.html" target="_blank" rel="noreferrer">
              راهنمای استقرار ایستای Vite
            </a>
          </li>
          <li>
            <a href="https://playwright.dev/" target="_blank" rel="noreferrer">
              مستندات Playwright
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
