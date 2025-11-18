import { useState } from 'react';
import { MusicProvider, useMusic } from './context/MusicContext';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import Home from './components/Home';
import Search from './components/Search';
import Library from './components/Library';
import PlaylistView from './components/PlaylistView';

function AppContent() {
  const [currentView, setCurrentView] = useState('home');
  const { playlists } = useMusic();

  const handlePlaylistClick = (playlistId: string) => {
    setCurrentView(`playlist-${playlistId}`);
  };

  const renderContent = () => {
    if (currentView === 'home') {
      return <Home onPlaylistClick={handlePlaylistClick} />;
    }
    
    if (currentView === 'search') {
      return <Search />;
    }
    
    if (currentView === 'library') {
      return <Library onPlaylistClick={handlePlaylistClick} />;
    }
    
    if (currentView.startsWith('playlist-')) {
      const playlistId = currentView.replace('playlist-', '');
      const playlist = playlists.find((p) => p.id === playlistId);
      if (playlist) {
        return <PlaylistView playlist={playlist} />;
      }
    }
    
    return <Home onPlaylistClick={handlePlaylistClick} />;
  };

  return (
    <div className="h-screen flex flex-col bg-spotify-gray text-white">
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
        {renderContent()}
      </div>
      <Player />
    </div>
  );
}

function App() {
  return (
    <MusicProvider>
      <AppContent />
    </MusicProvider>
  );
}

export default App;
