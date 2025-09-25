import React from 'react';

const Search: React.FC = () => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">Search</h1>
    <input type="text" placeholder="Search..." className="w-full bg-secondary text-text px-3 py-2 rounded mb-4" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      <div className="bg-background rounded p-2">Result 1</div>
      <div className="bg-background rounded p-2">Result 2</div>
      <div className="bg-background rounded p-2">Result 3</div>
      <div className="bg-background rounded p-2">Result 4</div>
    </div>
  </div>
);

export default Search;
