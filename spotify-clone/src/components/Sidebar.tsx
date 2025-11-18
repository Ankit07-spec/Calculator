import React from 'react';
import { useMusic } from '../context/MusicContext';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const { playlists } = useMusic();

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'search', label: 'Search' },
    { id: 'library', label: 'Your Library' },
  ];

  return (
    <div className="w-64 bg-black text-white h-full flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-spotify-green">Spotify</h1>
      </div>

      <nav className="flex-1 px-2">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentView(item.id)}
                className={`w-full text-left px-4 py-3 rounded-md transition-colors ${
                  currentView === item.id
                    ? 'bg-spotify-light-gray text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <div className="px-4 py-2 text-gray-400 text-sm font-semibold">PLAYLISTS</div>
          <ul className="space-y-2">
            {playlists.map((playlist) => (
              <li key={playlist.id}>
                <button
                  onClick={() => setCurrentView(`playlist-${playlist.id}`)}
                  className={`w-full text-left px-4 py-2 rounded-md transition-colors text-sm ${
                    currentView === `playlist-${playlist.id}`
                      ? 'bg-spotify-light-gray text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {playlist.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
