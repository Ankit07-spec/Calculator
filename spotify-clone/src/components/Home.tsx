import React from 'react';
import { useMusic } from '../context/MusicContext';

interface HomeProps {
  onPlaylistClick: (playlistId: string) => void;
}

const Home: React.FC<HomeProps> = ({ onPlaylistClick }) => {
  const { playlists } = useMusic();

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-spotify-light-gray/40 to-spotify-gray p-8">
      <h1 className="text-4xl font-bold mb-8">Good evening</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Your Playlists</h2>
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
              <p className="text-gray-400 text-sm line-clamp-2">{playlist.description}</p>
              
              <button
                className="w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:scale-105"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlaylistClick(playlist.id);
                }}
              >
                <svg className="w-5 h-5 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Made For You</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {playlists.slice(0, 5).map((playlist) => (
            <div
              key={`made-for-you-${playlist.id}`}
              onClick={() => onPlaylistClick(playlist.id)}
              className="bg-spotify-light-gray p-4 rounded-lg cursor-pointer transition-all hover:bg-spotify-light-gray/80 group"
            >
              <div
                className="w-full aspect-square rounded-lg mb-4 shadow-lg"
                style={{ background: playlist.coverImage }}
              />
              <h3 className="text-white font-semibold mb-2 truncate">{playlist.name}</h3>
              <p className="text-gray-400 text-sm line-clamp-2">Personalized for you</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
