import React from 'react';
import { useMusic } from '../context/MusicContext';
import { formatDuration } from '../data/mockData';

const Player: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    togglePlay,
    seekTo,
    setVolume,
    nextTrack,
    previousTrack,
  } = useMusic();

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    seekTo(Number(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
  };

  if (!currentTrack) {
    return (
      <div className="h-24 bg-spotify-black border-t border-spotify-light-gray flex items-center justify-center text-gray-500">
        Select a track to start playing
      </div>
    );
  }

  return (
    <div className="h-24 bg-spotify-black border-t border-spotify-light-gray px-4 flex items-center justify-between">
      {/* Track Info */}
      <div className="flex items-center space-x-4 w-1/4">
        <div
          className="w-14 h-14 rounded"
          style={{ background: currentTrack.albumArt }}
        />
        <div className="flex-1 min-w-0">
          <div className="text-white text-sm font-medium truncate">
            {currentTrack.title}
          </div>
          <div className="text-gray-400 text-xs truncate">
            {currentTrack.artist}
          </div>
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center w-2/4 max-w-2xl">
        <div className="flex items-center space-x-4 mb-2">
          <button
            onClick={previousTrack}
            className="text-gray-400 hover:text-white transition-colors"
            title="Previous"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          <button
            onClick={togglePlay}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            onClick={nextTrack}
            className="text-gray-400 hover:text-white transition-colors"
            title="Next"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 18h2V6h-2zm-11-7l8.5-6v12z" />
            </svg>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center space-x-2 w-full">
          <span className="text-xs text-gray-400 w-10 text-right">
            {formatDuration(Math.floor(currentTime))}
          </span>
          <input
            type="range"
            min="0"
            max={duration || currentTrack.duration}
            value={currentTime}
            onChange={handleSeek}
            className="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #1DB954 0%, #1DB954 ${
                (currentTime / (duration || currentTrack.duration)) * 100
              }%, #4d4d4d ${(currentTime / (duration || currentTrack.duration)) * 100}%, #4d4d4d 100%)`,
            }}
          />
          <span className="text-xs text-gray-400 w-10">
            {formatDuration(duration || currentTrack.duration)}
          </span>
        </div>
      </div>

      {/* Volume Control */}
      <div className="flex items-center space-x-2 w-1/4 justify-end">
        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
        </svg>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #1DB954 0%, #1DB954 ${volume * 100}%, #4d4d4d ${
              volume * 100
            }%, #4d4d4d 100%)`,
          }}
        />
      </div>
    </div>
  );
};

export default Player;
