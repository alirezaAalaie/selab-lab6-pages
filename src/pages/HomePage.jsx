import InfoCard from '../components/InfoCard.jsx';

const HIGHLIGHTS = [
  {
    tag: 'سایت ایستا',
    title: 'ساخت‌شده با React و Vite',
    description:
      'خروجی کاملاً ایستا بدون نیاز به پردازش سمت سرور، بهینه‌سازی‌شده برای انتشار سریع روی GitHub Pages.',
  },
  {
    tag: 'تست خودکار',
    title: 'کیفیت تضمین‌شده با تست واحد و E2E',
    description:
      'بررسی کامپوننت‌ها با Vitest و React Testing Library و آزمون سرتاسری روی خروجی واقعی dist با Playwright.',
  },
  {
    tag: 'استقرار پیوسته',
    title: 'انتشار خودکار با GitHub Actions',
    description:
      'با هر push روی شاخه main، مراحل lint، تست، build و استقرار روی GitHub Pages به‌صورت خودکار اجرا می‌شوند.',
  },
];

export default function HomePage() {
  return (
    <section className="page">
      <div className="hero">
        <span className="hero-badge">بخش ۶ — استقرار سایت ایستا (نسخه ۱.۱ — انتشار خودکار)</span>
        <h1>پروژه CI/CD آزمایشگاه مهندسی نرم‌افزار ۶</h1>
        <p>
          این وب‌سایت ایستا برای نمایش معماری پایپ‌لاین یکپارچه‌سازی و استقرار پیوسته طراحی شده
          و به‌صورت مستقیم روی GitHub Pages منتشر می‌شود.
        </p>
      </div>
      <div className="card-grid">
        {HIGHLIGHTS.map((item) => (
          <InfoCard
            key={item.title}
            tag={item.tag}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
