'use client';

import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';

export function SiteChrome({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
