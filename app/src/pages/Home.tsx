import React from 'react';

const Home: React.FC = () => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">NetStream</h1>
    <div className="bg-secondary rounded-lg p-4 mb-4">Featured Content Carousel (placeholder)</div>
    <div className="mb-4">
      <h2 className="text-lg font-semibold mb-2">Recently Watched</h2>
      <div className="flex gap-2 overflow-x-auto">
        <div className="bg-background rounded p-2 min-w-[120px]">Video 1</div>
        <div className="bg-background rounded p-2 min-w-[120px]">Video 2</div>
        <div className="bg-background rounded p-2 min-w-[120px]">Video 3</div>
      </div>
    </div>
    <div>
      <h2 className="text-lg font-semibold mb-2">Trending</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <div className="bg-background rounded p-2">Trending 1</div>
        <div className="bg-background rounded p-2">Trending 2</div>
        <div className="bg-background rounded p-2">Trending 3</div>
        <div className="bg-background rounded p-2">Trending 4</div>
      </div>
    </div>
  </div>
);

export default Home;
