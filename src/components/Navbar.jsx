import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'خانه', end: true },
  { to: '/pipeline', label: 'معماری پایپ‌لاین' },
  { to: '/about', label: 'درباره' },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <span className="brand">آزمایشگاه CI/CD ۶</span>
        <nav aria-label="منوی اصلی" className="nav-links">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
