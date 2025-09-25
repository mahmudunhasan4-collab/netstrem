import React, { useState } from 'react';
import VideoPlayer from '../components/VideoPlayer';

const mockVideo = {
  src: 'https://www.w3schools.com/html/mov_bbb.mp4',
  title: 'Big Buck Bunny',
  description: 'A sample video for demonstration.',
  qualities: [
    { label: '360p', src: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    { label: '720p', src: 'https://www.w3schools.com/html/mov_bbb.mp4' }
  ],
  subtitles: [
    { label: 'English', src: '' }
  ]
};

const Player: React.FC = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [history, setHistory] = useState(['Watched at 00:00']);

  return (
    <div className="p-4">
      <VideoPlayer
        src={mockVideo.src}
        title={mockVideo.title}
        description={mockVideo.description}
        qualities={mockVideo.qualities}
        subtitles={mockVideo.subtitles}
      />
      <div className="flex items-center justify-between mt-4">
        <button
          className={`px-4 py-2 rounded ${isFavorite ? 'bg-accent text-white' : 'bg-secondary text-text'}`}
          onClick={() => setIsFavorite((fav) => !fav)}
        >
          {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
        <div className="text-xs text-secondary">History: {history.join(', ')}</div>
      </div>
    </div>
  );
};

export default Player;
