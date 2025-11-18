import type { Track, Playlist } from '../types';

export const mockTracks: Track[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Luna Eclipse',
    album: 'Nocturnal Vibes',
    duration: 234,
    albumArt: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    id: '2',
    title: 'Electric Pulse',
    artist: 'Neon Waves',
    album: 'Synthwave Collection',
    duration: 198,
    albumArt: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    id: '3',
    title: 'Ocean Breeze',
    artist: 'Coastal Sounds',
    album: 'Summer Memories',
    duration: 267,
    albumArt: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  },
  {
    id: '4',
    title: 'Urban Jungle',
    artist: 'City Lights',
    album: 'Metropolitan',
    duration: 189,
    albumArt: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  },
  {
    id: '5',
    title: 'Starlight Symphony',
    artist: 'Cosmic Orchestra',
    album: 'Galaxy Tales',
    duration: 312,
    albumArt: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },
  {
    id: '6',
    title: 'Desert Mirage',
    artist: 'Sahara Beats',
    album: 'Endless Dunes',
    duration: 245,
    albumArt: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
  },
  {
    id: '7',
    title: 'Neon Nights',
    artist: 'Retro Future',
    album: 'Back to the 80s',
    duration: 221,
    albumArt: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  },
  {
    id: '8',
    title: 'Mountain Echo',
    artist: 'Alpine Sounds',
    album: 'Peak Experience',
    duration: 278,
    albumArt: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
  },
  {
    id: '9',
    title: 'Digital Rain',
    artist: 'Cyber Dreams',
    album: 'Matrix Vibes',
    duration: 203,
    albumArt: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
  },
  {
    id: '10',
    title: 'Sunset Boulevard',
    artist: 'Golden Hour',
    album: 'Evening Glow',
    duration: 256,
    albumArt: 'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)',
  },
];

export const mockPlaylists: Playlist[] = [
  {
    id: 'p1',
    name: 'Chill Vibes',
    description: 'Relax and unwind with these smooth tracks',
    coverImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tracks: [mockTracks[0], mockTracks[2], mockTracks[7]],
  },
  {
    id: 'p2',
    name: 'Workout Mix',
    description: 'High energy beats to power your workout',
    coverImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tracks: [mockTracks[1], mockTracks[3], mockTracks[8]],
  },
  {
    id: 'p3',
    name: 'Focus Flow',
    description: 'Stay concentrated with ambient sounds',
    coverImage: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    tracks: [mockTracks[4], mockTracks[5], mockTracks[9]],
  },
  {
    id: 'p4',
    name: 'Night Drive',
    description: 'Perfect soundtrack for late night cruising',
    coverImage: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    tracks: [mockTracks[6], mockTracks[1], mockTracks[0]],
  },
  {
    id: 'p5',
    name: 'Summer Hits',
    description: 'Feel the sunshine with these summer anthems',
    coverImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    tracks: [mockTracks[2], mockTracks[9], mockTracks[5]],
  },
  {
    id: 'p6',
    name: 'Indie Favorites',
    description: 'Discover the best indie tracks',
    coverImage: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    tracks: [mockTracks[3], mockTracks[7], mockTracks[4]],
  },
];

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
