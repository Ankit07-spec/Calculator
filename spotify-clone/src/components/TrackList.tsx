import React from 'react';
import type { Track } from '../types';
import { useMusic } from '../context/MusicContext';
import { formatDuration } from '../data/mockData';

interface TrackListProps {
  tracks: Track[];
}

const TrackList: React.FC<TrackListProps> = ({ tracks }) => {
  const { playTrack, currentTrack, isPlaying } = useMusic();

  return (
    <div className="mt-6">
      <div className="grid grid-cols-[auto_2fr_2fr_1fr_auto] gap-4 px-4 py-2 text-sm text-gray-400 border-b border-spotify-light-gray">
        <div className="w-8">#</div>
        <div>TITLE</div>
        <div>ALBUM</div>
        <div>DURATION</div>
        <div className="w-8"></div>
      </div>

      <div className="mt-2">
        {tracks.map((track, index) => {
          const isCurrentTrack = currentTrack?.id === track.id;
          const isCurrentlyPlaying = isCurrentTrack && isPlaying;

          return (
            <div
              key={track.id}
              onClick={() => playTrack(track)}
              className={`grid grid-cols-[auto_2fr_2fr_1fr_auto] gap-4 px-4 py-3 rounded-md cursor-pointer transition-colors group ${
                isCurrentTrack ? 'bg-spotify-light-gray' : 'hover:bg-spotify-light-gray'
              }`}
            >
              <div className="w-8 flex items-center justify-center text-gray-400">
                {isCurrentlyPlaying ? (
                  <div className="flex space-x-0.5 items-end h-4">
                    <div className="w-0.5 bg-spotify-green animate-pulse" style={{ height: '60%' }}></div>
                    <div className="w-0.5 bg-spotify-green animate-pulse" style={{ height: '100%', animationDelay: '0.2s' }}></div>
                    <div className="w-0.5 bg-spotify-green animate-pulse" style={{ height: '80%', animationDelay: '0.4s' }}></div>
                  </div>
                ) : (
                  <span className="group-hover:hidden">{index + 1}</span>
                )}
                <svg
                  className={`w-4 h-4 text-white ${isCurrentlyPlaying ? 'hidden' : 'hidden group-hover:block'}`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>

              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 rounded flex-shrink-0"
                  style={{ background: track.albumArt }}
                />
                <div className="min-w-0">
                  <div className={`text-sm font-medium truncate ${isCurrentTrack ? 'text-spotify-green' : 'text-white'}`}>
                    {track.title}
                  </div>
                  <div className="text-xs text-gray-400 truncate">{track.artist}</div>
                </div>
              </div>

              <div className="flex items-center text-sm text-gray-400 truncate">
                {track.album}
              </div>

              <div className="flex items-center text-sm text-gray-400">
                {formatDuration(track.duration)}
              </div>

              <div className="w-8"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackList;
