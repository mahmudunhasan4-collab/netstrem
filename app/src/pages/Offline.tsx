import React from 'react';

const Offline: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-background text-text">
    <h1 className="text-2xl font-bold mb-4">Offline</h1>
    <p className="mb-4">You are currently offline. Some features may be unavailable.</p>
    <a href="/" className="bg-accent text-white px-4 py-2 rounded">Go Home</a>
  </div>
);

export default Offline;
