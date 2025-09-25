import React from 'react';

const HamburgerMenu: React.FC = () => (
  <aside className="fixed top-0 left-0 h-full w-64 bg-secondary text-text shadow-lg z-50 p-4">
    <nav className="flex flex-col gap-4">
      <a href="/repositories" className="hover:text-accent">Repositories</a>
      <a href="/history" className="hover:text-accent">History</a>
      <a href="/search" className="hover:text-accent">Search</a>
      <a href="/settings" className="hover:text-accent">Settings</a>
      <a href="/help" className="hover:text-accent">Help/Support</a>
    </nav>
  </aside>
);

export default HamburgerMenu;
