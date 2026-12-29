'use client';

import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from '@/src/lib/router-compat';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark.jsx';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Markets', to: '/markets' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Join as Consultant', to: '/become-consultant' }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container">
        <nav className="navbar" aria-label="Primary navigation">
          <Link to="/" className="brand-link" aria-label="Profnix Global home">
            <BrandMark size={36} />
            <span className="brand-wordmark">
              <span className="brand-name">Profnix</span>
              <span className="brand-sub">Global</span>
            </span>
          </Link>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <Link to="/contact" className="btn btn-outline btn-sm">
              Contact
            </Link>
            <Link to="/contact?topic=Account+Consultation" className="btn btn-primary btn-sm">
              Book Consultation
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
        <Link to="/contact" className="btn btn-primary" style={{ marginTop: 10 }}>
          Contact / Book a Consultation
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
