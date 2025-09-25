import React from 'react';

const History: React.FC = () => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">History</h1>
    <div className="flex flex-col gap-2">
      <div className="bg-background rounded p-2">Recently Watched 1</div>
      <div className="bg-background rounded p-2">Recently Watched 2</div>
      <div className="bg-background rounded p-2">Recently Watched 3</div>
    </div>
    <button className="mt-4 bg-accent text-white px-4 py-2 rounded">Clear History</button>
  </div>
);

export default History;
