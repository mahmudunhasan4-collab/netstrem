import React, { useRef, useState, useEffect } from 'react';
import Hls from 'hls.js';
import { MediaPlayer } from 'dashjs';

interface VideoPlayerProps {
  src: string;
  title?: string;
  description?: string;
  subtitles?: Array<{ label: string; src: string }>;
  qualities?: Array<{ label: string; src: string }>;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, title, description, subtitles = [], qualities = [] }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsInstance = useRef<Hls | null>(null);
  const dashInstance = useRef<any>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [selectedQuality, setSelectedQuality] = useState(src);
  const [selectedSubtitle, setSelectedSubtitle] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const time = Number(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const vol = Number(e.target.value);
    videoRef.current.volume = vol;
    setVolume(vol);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
    setLoading(false);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleError = () => {
    setError('Failed to load video.');
    setLoading(false);
  };

  const handleQualityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedQuality(e.target.value);
    setLoading(true);
  };

  // HLS/DASH setup effect
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Cleanup previous instances
    if (hlsInstance.current) {
      hlsInstance.current.destroy();
      hlsInstance.current = null;
    }
    if (dashInstance.current) {
      dashInstance.current.reset();
      dashInstance.current = null;
    }

    // HLS support
    if (selectedQuality.endsWith('.m3u8')) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(selectedQuality);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => setLoading(false));
        hls.on(Hls.Events.ERROR, () => setError('Failed to load HLS stream.'));
        hlsInstance.current = hls;
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = selectedQuality;
        setLoading(false);
      } else {
        setError('HLS not supported in this browser.');
      }
      return;
    }

    // DASH support
    if (selectedQuality.endsWith('.mpd')) {
      const player = MediaPlayer().create();
      player.initialize(video, selectedQuality, false);
      player.on('streamInitialized', () => setLoading(false));
      player.on('error', () => setError('Failed to load DASH stream.'));
      dashInstance.current = player;
      return;
    }

    // Native playback (MP4/WebM)
    video.src = selectedQuality;
    setLoading(false);
  }, [selectedQuality]);

  const handleSubtitleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSubtitle(e.target.value);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (!fullscreen) {
      videoRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setFullscreen(!fullscreen);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-background rounded-lg shadow-xl p-4">
      <div className="mb-2">
        <h2 className="text-xl font-bold">{title || 'Video Title'}</h2>
        <p className="text-sm text-secondary">{description || 'Video description goes here.'}</p>
      </div>
      <div className="relative bg-black rounded-lg overflow-hidden">
        {loading && <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10"><span className="text-white">Loading...</span></div>}
        {error && <div className="absolute inset-0 flex items-center justify-center bg-red-700 text-white z-10">{error}</div>}
        <video
          ref={videoRef}
          controls={false}
          className="w-full h-64"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onError={handleError}
        >
          {subtitles.map((sub) => (
            <track key={sub.label} label={sub.label} src={sub.src} kind="subtitles" />
          ))}
        </video>
        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-2 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <button onClick={handlePlayPause} className="bg-accent text-white px-4 py-2 rounded-lg touch-manipulation active:bg-blue-700 focus:bg-blue-700">
              {playing ? 'Pause' : 'Play'}
            </button>
            <input
              type="range"
              min={0}
              max={duration}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 mx-2 h-8"
            />
            <span className="text-xs text-white">{Math.floor(currentTime)} / {Math.floor(duration)}s</span>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-white">Volume</label>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={handleVolume}
              className="w-24 h-8"
            />
            <button onClick={handleFullscreen} className="bg-secondary text-white px-4 py-2 rounded-lg touch-manipulation active:bg-accent focus:bg-accent">{fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</button>
            <button className="bg-secondary text-white px-4 py-2 rounded-lg touch-manipulation active:bg-accent focus:bg-accent">PiP</button>
            <select value={selectedQuality} onChange={handleQualityChange} className="bg-secondary text-white px-4 py-2 rounded-lg">
              <option value={src}>Default</option>
              {qualities.map((q) => (
                <option key={q.label} value={q.src}>{q.label}</option>
              ))}
            </select>
            <select value={selectedSubtitle || ''} onChange={handleSubtitleChange} className="bg-secondary text-white px-4 py-2 rounded-lg">
              <option value="">No Subtitles</option>
              {subtitles.map((sub) => (
                <option key={sub.label} value={sub.src}>{sub.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
