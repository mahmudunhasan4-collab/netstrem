import React from 'react';

const Header: React.FC = () => (
  <header className="flex items-center justify-between px-4 py-2 bg-primary text-text shadow-md">
    <div className="flex items-center gap-2">
      <img src="/logo.svg" alt="NetStream Logo" className="h-8 w-8" />
      <span className="font-bold text-lg">NetStream</span>
    </div>
    <input
      type="text"
      placeholder="Search..."
      className="bg-secondary text-text px-3 py-1 rounded focus:outline-none"
    />
    <button className="ml-4 p-2 rounded bg-accent text-white hover:bg-blue-600">
      <span className="sr-only">Open menu</span>
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
  </header>
);

export default Header;
