import { Link, useLocation } from 'react-router-dom';
import { Plus, Bell } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || (path === '/' && location.pathname === '/');

  return (
    <nav className="nm-nav">
      <Link to="/" className="nm-logo">
        <div className="nm-logo-icon">⬡</div>
        NexusMarket
      </Link>

      <Link 
        to="/" 
        className={`nm-nav-link ${isActive('/') ? 'active' : ''}`}
      >
        Mainboard
      </Link>
      
      <Link 
        to="/admin" 
        className={`nm-nav-link ${location.pathname.startsWith('/admin') ? 'active' : ''}`}
      >
        Admin
      </Link>

      <div className="nm-nav-actions">
        <button className="nm-btn nm-btn-outline" title="Benachrichtigungen">
          <Bell size={16} />
        </button>
        <Link to="/admin?tab=new" className="nm-btn nm-btn-primary">
          <Plus size={16} />
          Angebot einstellen
        </Link>
      </div>
    </nav>
  );
}
