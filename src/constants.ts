import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEURAL_LINK_v1.0',
    artist: 'CYBER_VOID',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: '/src/assets/images/album_cover_1_1777532944253.png',
  },
  {
    id: '2',
    title: 'CYBER_PULSE_EX',
    artist: 'CORE_DUMP',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: '/src/assets/images/album_cover_2_1777532962538.png',
  },
  {
    id: '3',
    title: 'VOID_PROTOCOL',
    artist: 'DATA_GHOST',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: '/src/assets/images/album_cover_3_1777532976664.png',
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
export const INITIAL_DIRECTION = 'UP';
export const GAME_SPEED = 100;
