import { Link, useLocation } from 'wouter';
import { BookOpen, Map, Home, LogOut, UserCircle } from 'lucide-react';
import logo from '../assets/logo.png';
import { useAuth } from '../lib/store.js';

export function Layout({ children }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard' },
    { icon: BookOpen, label: 'Materials', href: '/materials' },
    { icon: Map, label: 'Roadmaps', href: '/roadmaps' },
  ];

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <img src={logo} alt="StudyMate Logo" />
          </div>
          <span className="sidebar-logo-text">StudyMate</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const isActive = location.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <div className={`sidebar-link${isActive ? ' active' : ''}`}>
                  <span className="sidebar-link-icon">
                    <item.icon size={20} />
                  </span>
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <UserCircle size={32} color="var(--color-primary)" />
            <div>
              <span className="sidebar-user-name">{user.name}</span>
              <span className="sidebar-user-email">{user.email}</span>
            </div>
          </div>
          <button className="sidebar-logout" onClick={logout}>
            <LogOut size={16} />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="page-container">
          {children}
        </div>
      </main>

      {/* Mobile Nav */}
      <div className="mobile-nav">
        {navItems.map((item) => {
          const isActive = location.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div className={`mobile-nav-item${isActive ? ' active' : ''}`}>
                <item.icon size={20} />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
