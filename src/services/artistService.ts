import artists from "../data/artists.json";
import type { Artist } from "../types/artist";

const API_DELAY = 800;
const SHOULD_FAIL = false;

export const fetchArtists = (): Promise<Artist[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SHOULD_FAIL) {
        reject(new Error("Failed to fetch artists."));
      } else {
        resolve(artists);
      }
    }, API_DELAY);
  });
};

export const fetchArtistById = (
  id: number
): Promise<Artist | undefined> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SHOULD_FAIL) {
        reject(new Error("Failed to fetch artist."));
      } else {
        const artist = artists.find((artist) => artist.id === id);
        resolve(artist);
      }
    }, API_DELAY);
  });
};