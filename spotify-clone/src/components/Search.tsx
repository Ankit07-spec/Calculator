import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import { mockTracks } from '../data/mockData';
import TrackList from './TrackList';

const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { playlists } = useMusic();

  const filteredTracks = mockTracks.filter(
    (track) =>
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.album.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPlaylists = playlists.filter((playlist) =>
    playlist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-spotify-light-gray/40 to-spotify-gray p-8">
      <div className="mb-8">
        <input
          type="text"
          placeholder="What do you want to listen to?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-2xl px-12 py-3 bg-white rounded-full text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify-green"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '16px center',
            backgroundSize: '20px',
          }}
        />
      </div>

      {!searchQuery ? (
        <div>
          <h2 className="text-2xl font-bold mb-6">Browse All</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {['Pop', 'Hip-Hop', 'Rock', 'Jazz', 'Electronic', 'Classical', 'Country', 'R&B', 'Indie', 'Metal'].map(
              (genre, index) => (
                <div
                  key={genre}
                  className="aspect-square rounded-lg p-4 cursor-pointer hover:scale-105 transition-transform"
                  style={{
                    background: [
                      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                      'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
                      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                      'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
                      'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
                      'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)',
                    ][index],
                  }}
                >
                  <h3 className="text-2xl font-bold">{genre}</h3>
                </div>
              )
            )}
          </div>
        </div>
      ) : (
        <div>
          {filteredPlaylists.length > 0 && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Playlists</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredPlaylists.map((playlist) => (
                  <div
                    key={playlist.id}
                    className="bg-spotify-light-gray p-4 rounded-lg cursor-pointer transition-all hover:bg-spotify-light-gray/80"
                  >
                    <div
                      className="w-full aspect-square rounded-lg mb-4 shadow-lg"
                      style={{ background: playlist.coverImage }}
                    />
                    <h3 className="text-white font-semibold mb-2 truncate">{playlist.name}</h3>
                    <p className="text-gray-400 text-sm line-clamp-2">{playlist.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {filteredTracks.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Songs</h2>
              <TrackList tracks={filteredTracks} />
            </section>
          )}

          {filteredTracks.length === 0 && filteredPlaylists.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
