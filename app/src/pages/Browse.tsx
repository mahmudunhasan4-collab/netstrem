import React from 'react';

const Browse: React.FC = () => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">Browse</h1>
    <div className="mb-4 flex gap-2">
      <select className="bg-secondary text-text rounded px-2 py-1">
        <option>All Categories</option>
        <option>Movies</option>
        <option>TV Shows</option>
      </select>
      <select className="bg-secondary text-text rounded px-2 py-1">
        <option>Sort by Date</option>
        <option>Sort by Popularity</option>
        <option>Sort Alphabetically</option>
      </select>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      <div className="bg-background rounded p-2">Content 1</div>
      <div className="bg-background rounded p-2">Content 2</div>
      <div className="bg-background rounded p-2">Content 3</div>
      <div className="bg-background rounded p-2">Content 4</div>
    </div>
  </div>
);

export default Browse;
