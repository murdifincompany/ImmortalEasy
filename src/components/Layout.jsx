import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, User } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="container">
      <div className="content">
        <Outlet />
      </div>

      <nav className="bottom-nav">
        <Link to="/" className={`nav-item ${path === '/' ? 'active' : ''}`}>
          <Home size={24} />
          <span>HOME</span>
        </Link>
        <Link to="/library" className={`nav-item ${path === '/library' ? 'active' : ''}`}>
          <BookOpen size={24} />
          <span>LIBRARY</span>
        </Link>
        <Link to="/profile" className={`nav-item ${path === '/profile' ? 'active' : ''}`}>
          <User size={24} />
          <span>PROFILE</span>
        </Link>
      </nav>
    </div>
  );
}
