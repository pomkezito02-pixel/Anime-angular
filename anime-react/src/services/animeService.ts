import type { Anime, JikanResponse } from '../types/anime';
import { mockAnime } from '../data/mockAnime';

const BASE_URL = 'https://api.jikan.moe/v4';

async function pedir(url: string): Promise<Anime[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`Error ${res.status}`);
    const json: JikanResponse = await res.json();
    return json.data;
  } catch {
    console.warn('Jikan no responde, usando datos de prueba');
    return mockAnime;
  }
}

export function getTopAnime(): Promise<Anime[]> {
  return pedir(`${BASE_URL}/top/anime?limit=12`);
}

export function searchAnime(query: string): Promise<Anime[]> {
  return pedir(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=12`);
}