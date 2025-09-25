import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
jest.mock('dashjs', () => ({ MediaPlayer: jest.fn() }));
jest.mock('hls.js', () => jest.fn());
import VideoPlayer from '../components/VideoPlayer';

describe('VideoPlayer', () => {
  const src = 'test.mp4';
  it('renders video player with title and description', () => {
    render(<VideoPlayer src={src} title="Test Video" description="Test Description" />);
    expect(screen.getByText('Test Video')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('shows play/pause button', () => {
    render(<VideoPlayer src={src} />);
    expect(screen.getByRole('button', { name: /play/i })).toBeInTheDocument();
  });


  // More tests can be added for HLS/DASH, subtitles, quality selection, etc.
});
