import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import PipelinePage from './pages/PipelinePage.jsx';
import AboutPage from './pages/AboutPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pipeline" element={<PipelinePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container">
          <p>آزمایشگاه مهندسی نرم‌افزار ۶ — وب‌سایت ایستا روی GitHub Pages</p>
        </div>
      </footer>
    </div>
  );
}
