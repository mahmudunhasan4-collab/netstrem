import React from 'react';

const RepositoryContent: React.FC = () => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">Repository Content</h1>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      <div className="bg-background rounded p-2">Repo Item 1</div>
      <div className="bg-background rounded p-2">Repo Item 2</div>
      <div className="bg-background rounded p-2">Repo Item 3</div>
      <div className="bg-background rounded p-2">Repo Item 4</div>
    </div>
  </div>
);

export default RepositoryContent;
