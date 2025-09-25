import React from 'react';

const BottomNav: React.FC = () => (
  <nav className="fixed bottom-0 left-0 right-0 bg-primary text-text flex justify-around items-center py-3 shadow-lg z-50">
    <button className="flex flex-col items-center touch-manipulation px-4 py-2 rounded-lg active:bg-accent focus:bg-accent">
      <span className="material-icons text-2xl">dashboard</span>
      <span className="text-xs">Home</span>
    </button>
    <button className="flex flex-col items-center touch-manipulation px-4 py-2 rounded-lg active:bg-accent focus:bg-accent">
      <span className="material-icons text-2xl">grid_view</span>
      <span className="text-xs">Browse</span>
    </button>
    <button className="flex flex-col items-center touch-manipulation px-4 py-2 rounded-lg active:bg-accent focus:bg-accent">
      <span className="material-icons text-2xl">favorite</span>
      <span className="text-xs">Favorites</span>
    </button>
    <button className="flex flex-col items-center touch-manipulation px-4 py-2 rounded-lg active:bg-accent focus:bg-accent">
      <span className="material-icons text-2xl">person</span>
      <span className="text-xs">Profile</span>
    </button>
  </nav>
);

export default BottomNav;
