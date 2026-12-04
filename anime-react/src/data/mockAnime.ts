import type { Anime } from '../types/anime';

export const mockAnime: Anime[] = [
  { mal_id: 1, title: 'Black Clover', score: 8.1, episodes: 170, synopsis: 'Asta busca ser el Rey Mago.', images: { jpg: { image_url: '/img/black-clover.jpg' } } },
  { mal_id: 2, title: 'Naruto', score: 8.0, episodes: 220, synopsis: 'Un ninja sueña con ser Hokage.', images: { jpg: { image_url: '/img/naruto.jpg' } } },
  { mal_id: 3, title: 'One Piece', score: 8.7, episodes: 1100, synopsis: 'Luffy busca el tesoro más grande del mundo.', images: { jpg: { image_url: '/img/one-piece.jpg' } } },
  { mal_id: 4, title: 'Attack on Titan', score: 8.5, episodes: 87, synopsis: 'La humanidad vive tras muros para huir de los titanes.', images: { jpg: { image_url: '/img/attack-on-titan.jpg' } } },
  { mal_id: 5, title: 'Demon Slayer', score: 8.4, episodes: 55, synopsis: 'Tanjiro cazará demonios para salvar a su hermana.', images: { jpg: { image_url: '/img/demon-slayer.jpg' } } },
  { mal_id: 6, title: 'Jujutsu Kaisen', score: 8.6, episodes: 47, synopsis: 'Yuji entra al mundo de los hechiceros.', images: { jpg: { image_url: '/img/jujutsu-kaisen.jpg' } } },
];
