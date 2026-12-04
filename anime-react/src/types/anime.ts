export interface Anime {
  mal_id: number;
  title: string;
  score: number | null;
  episodes: number | null;
  synopsis: string | null;
  images: { jpg: { image_url: string } };
}

export interface JikanResponse {
  data: Anime[];
}
