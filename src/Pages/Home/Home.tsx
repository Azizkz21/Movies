import { useEffect, useState } from "react";
import {
  fetchFromTMDB,
  getTVSeasonsAndEpisodes,
} from "../../api/fetchFromTMDB";
import Banner from "./Banner";
import Recently from "./Recently";
import Trending from "./Trending";
import NewReleaseMovies from "./NewReleaseMovies";
import NewReleaseSeries from "./NewReleaseSeries";
import Recommended from "./Recommended";
import { useDetailedList } from "../../hooks/useDetailedList";
import type {
  Category,
  ContentCard,
  Genre,
  RecentlyTVList,
  TrendingBanner,
} from "../../types/media";
import { useHomeData } from "../../hooks/useHomeData";
import { useRecommended } from "../../hooks/useRecommended";

export default function Home() {
  const [recentlyTV, setRecentlyTV] = useState<RecentlyTVList[]>([]);
  const [category, setCategory] = useState<Category>("movies");
  // new movies fetch
  const { dataList: newMovies, loading: loadingMovies } =
    useDetailedList<ContentCard>("/movie/now_playing", "movie", 4);

  // new tv fetch
  const { dataList: newTv, loading: loadingTv } = useDetailedList<ContentCard>(
    "/tv/airing_today",
    "tv",
    4,
  );

  // Trending fetch
  const { dataList: trending, loading: loadingTrending } =
    useDetailedList<ContentCard>("/trending/movie/week", "movie", 3);

  // Banner trending
  const { data: heroData } = useHomeData<{
    results: TrendingBanner[];
  }>("/trending/all/week");
  // Genres
  const { data: genreDataM } = useHomeData<{
    genres: Genre[];
  }>("/genre/movie/list");

  const { data: genreDataTv } = useHomeData<{
    genres: Genre[];
  }>("/genre/tv/list");

  const hero = heroData?.results ?? [];
  const genreM = genreDataM?.genres ?? [];
  const genreTV = genreDataTv?.genres ?? [];

  const { dataItem: recommendedList, loading: loadingRecommended } =
    useRecommended<ContentCard>(category, 8);

  useEffect(() => {
    const loadRecentlyTV = async () => {
      const tvList = await fetchFromTMDB<{ results: Array<{ id: number }> }>(
        "/discover/tv",
        "&language=en-US&sort_by=first_air_date.desc",
      );
      const sliced = tvList.results.slice(0, 4);
      const detailedTV = await Promise.all(
        sliced.map((tv) =>
          getTVSeasonsAndEpisodes<RecentlyTVList>(
            "/tv/",
            "&language=en-US&append_to_response=last_episode_to_air",
            tv.id,
          ),
        ),
      );
      setRecentlyTV(detailedTV);
    };
    loadRecentlyTV();
  }, []);

  return (
    <>
      <Banner hero={hero} genreM={genreM} genreTV={genreTV} />
      <Recently recentlyTV={recentlyTV} />
      <Trending trending={trending} />
      {loadingTrending && <p>Loading Trending shows...</p>}
      <NewReleaseMovies newMovies={newMovies} />
      {loadingMovies && <p>Loading movies...</p>}
      <NewReleaseSeries newTv={newTv} />
      {loadingTv && <p>Loading TV shows...</p>}
      <Recommended
        setCategory={setCategory}
        category={category}
        dataList={recommendedList}
        title="Recommended"
        hasTabs={true}
        more={true}
      />
      {loadingRecommended && <p>Loading Recommended shows...</p>}
    </>
  );
}
