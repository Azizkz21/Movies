import type { Genre } from "../types/media";

export const getGenreNames = (
  genreM: Genre[],
  genreTV: Genre[],
  ids?: number[],
): string[] => {
  const allGenres = [...genreM, ...genreTV];
  return (ids ?? [])
    .map((id) => allGenres.find((genre) => genre.id === id)?.name)
    .filter((name): name is string => Boolean(name));
};
