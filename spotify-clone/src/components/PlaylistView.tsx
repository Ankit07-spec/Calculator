import React from 'react';
import type { Playlist } from '../types';
import { useMusic } from '../context/MusicContext';
import TrackList from './TrackList';

interface PlaylistViewProps {
  playlist: Playlist;
}

const PlaylistView: React.FC<PlaylistViewProps> = ({ playlist }) => {
  const { playTrack, setCurrentPlaylist } = useMusic();

  const handlePlayAll = () => {
    setCurrentPlaylist(playlist);
    if (playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0]);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Playlist Header */}
      <div
        className="h-80 p-8 flex items-end"
        style={{
          background: `linear-gradient(180deg, ${playlist.coverImage.replace('linear-gradient(135deg, ', '').replace(')', '')} 0%, #121212 100%)`,
        }}
      >
        <div className="flex items-end space-x-6">
          <div
            className="w-56 h-56 rounded-lg shadow-2xl flex-shrink-0"
            style={{ background: playlist.coverImage }}
          />
          <div className="pb-2">
            <div className="text-sm font-semibold mb-2">PLAYLIST</div>
            <h1 className="text-7xl font-bold mb-6">{playlist.name}</h1>
            <p className="text-gray-300 mb-4">{playlist.description}</p>
            <div className="text-sm text-gray-300">
              {playlist.tracks.length} songs
            </div>
          </div>
        </div>
      </div>

      {/* Playlist Content */}
      <div className="p-8 bg-gradient-to-b from-spotify-light-gray/40 to-spotify-gray">
        <button
          onClick={handlePlayAll}
          className="w-14 h-14 bg-spotify-green rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg mb-6"
        >
          <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>

        <TrackList tracks={playlist.tracks} />
      </div>
    </div>
  );
};

export default PlaylistView;
