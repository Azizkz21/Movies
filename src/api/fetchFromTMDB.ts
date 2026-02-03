export const BASE_URL = "https://api.themoviedb.org/3";
export const API_KEY = "f31c4388f572442e89ea8e724c9d91dc";

export const fetchFromTMDB = async <T>(
  endpoint: string,
  detail: string,
  signal?: AbortSignal,
): Promise<T> => {
  const separator = endpoint.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}${detail}`;

  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`TMDB request failed: ${res.status}`);
  }
  const data: T = await res.json();
  return data;
};

export const getTVSeasonsAndEpisodes = async <T>(
  endpoint: string,
  detail: string,
  tvId: number,
  signal?: AbortSignal,
): Promise<T> => {
  const separator = endpoint.includes("?") ? "&" : "?";

  const url = `${BASE_URL}${endpoint}${tvId}${separator}api_key=${API_KEY}${detail}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`TMDB request failed: ${res.status}`);
  }
  const data: T = await res.json();
  return data;
};
