import React from 'react';
import { useMusic } from '../context/MusicContext';
import { mockTracks } from '../data/mockData';
import TrackList from './TrackList';

interface LibraryProps {
  onPlaylistClick: (playlistId: string) => void;
}

const Library: React.FC<LibraryProps> = ({ onPlaylistClick }) => {
  const { playlists } = useMusic();

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-spotify-light-gray/40 to-spotify-gray p-8">
      <h1 className="text-4xl font-bold mb-8">Your Library</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              onClick={() => onPlaylistClick(playlist.id)}
              className="bg-spotify-light-gray p-4 rounded-lg cursor-pointer transition-all hover:bg-spotify-light-gray/80 group"
            >
              <div
                className="w-full aspect-square rounded-lg mb-4 shadow-lg"
                style={{ background: playlist.coverImage }}
              />
              <h3 className="text-white font-semibold mb-2 truncate">{playlist.name}</h3>
              <p className="text-gray-400 text-sm">{playlist.tracks.length} songs</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">All Songs</h2>
        <TrackList tracks={mockTracks} />
      </section>
    </div>
  );
};

export default Library;
