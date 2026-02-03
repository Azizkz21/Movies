export interface BaseContent {
  id: number;
  overview: string;
  vote_average: number;
  poster_path: string;
  backdrop_path?: string;
}

export interface ContentCard extends BaseContent {
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  genre_ids?: number[];
  runtime?: number;
  genres?: Genre[];
  seasons?: Season[];
  production_companies?: ProductionCompany[];
  production_countries?: ProductionCountry[];
  number_of_seasons?: number;
  number_of_episodes?: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface Season {
  id: number;
  season_number: number;
  episode_count: number;
  name: string;
}

export interface MovieDetails extends BaseContent {
  title: string;
  release_date: string;
  runtime: number;
  genres: Genre[];
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
}

export interface TVDetails extends BaseContent {
  name: string;
  first_air_date: string;
  number_of_seasons: number;
  number_of_episodes: number;
  seasons: Season[];
  genres: Genre[];
  production_companies: ProductionCompany[];
}

export interface Cast {
  id: number;
  name: string;
  profile_path?: string;
  character?: string;
}

export interface Episode {
  id: number;
  episode_number: number;
  name: string;
  overview?: string;
  still_path?: string;
}

export interface AuthorDetails {
  avatar_path: string | null;
}

export interface Review {
  id: string;
  author: string;
  content: string;
  created_at: string;
  author_details: AuthorDetails;
}

export type TrendingBanner = ContentCard & {
  genre_ids: number[];
};

export type RecentlyTVList = ContentCard & {
  name: string;
  first_air_date: string;
  number_of_seasons: number;
  number_of_episodes: number;
  seasons: Season[];
};

export type EpisodesType = Episode;
export type ReviewsType = Review;

export type Category = "movies" | "series" | "animation";
export type MediaType = "movie" | "tv";
