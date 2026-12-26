import { render, screen } from '@testing-library/react';
import InfoCard from '../components/InfoCard.jsx';

describe('InfoCard', () => {
  it('renders title, description, and optional tag', () => {
    render(
      <InfoCard
        tag="مرحله ۱"
        title="تست واحد"
        description="اجرای آزمون‌های کامپوننت با Vitest"
      />
    );

    expect(screen.getByText('مرحله ۱')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'تست واحد' })).toBeInTheDocument();
    expect(screen.getByText('اجرای آزمون‌های کامپوننت با Vitest')).toBeInTheDocument();
  });

  it('omits the tag element when tag is not provided', () => {
    const { container } = render(
      <InfoCard title="بدون برچسب" description="توضیح نمونه" />
    );

    expect(container.querySelector('.tag')).toBeNull();
    expect(screen.getByRole('heading', { name: 'بدون برچسب' })).toBeInTheDocument();
  });
});
