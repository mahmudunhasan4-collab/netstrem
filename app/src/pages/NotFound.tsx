import React from 'react';

const NotFound: React.FC = () => (
  <div className="p-4 flex flex-col items-center justify-center h-full">
    <h1 className="text-3xl font-bold mb-4 text-red-500">404 - Page Not Found</h1>
    <p className="text-lg text-text mb-4">Sorry, the page you are looking for does not exist.</p>
    <a href="/" className="bg-accent text-white px-4 py-2 rounded">Go Home</a>
  </div>
);

export default NotFound;
