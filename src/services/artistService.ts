import artists from "../data/artists.json";
import type { Artist } from "../types/artist";

const API_DELAY = 1200;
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