import { useParams } from "react-router-dom";
import {
  type Cast,
  type ContentCard,
  type EpisodesType,
  type MediaType,
  type ReviewsType,
} from "../../types/media";
import { useDetail } from "../../hooks/useDetail";
import { useEffect, useMemo, useState } from "react";
import { fetchFromTMDB } from "../../api/fetchFromTMDB";
import InfoMovie from "./InfoMovie";
import Recommended from "../Home/Recommended";
import Episodes from "./Episodes";
import Comments from "./Comments";

type CreditsResponse = {
  cast: Cast[];
};

type SimilarResponse = {
  results: ContentCard[];
};

type ReviewsResponse = {
  results: ReviewsType[];
};

type SeasonEpisodesResponse = {
  episodes: EpisodesType[];
};

export default function DetailsPage() {
  const { contentType: rawType, id } = useParams();
  const contentType: MediaType | undefined =
    rawType === "movie" || rawType === "tv" ? rawType : undefined;
  const [cast, setCast] = useState<Cast[]>([]);
  const [similarCards, setSimilarCards] = useState<ContentCard[]>([]);
  const [currentTab, setCurrentTab] = useState<number | null>(null);
  const [episodes, setEpisodes] = useState<EpisodesType[]>([]);
  const [reviews, setReviews] = useState<ReviewsType[]>([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  const {
    dataItem: data,
    loading,
    error: err,
  } = useDetail<ContentCard>(contentType ?? "movie", Number(id));

  useEffect(() => {
    if (!id || !contentType) return;

    let cancelled = false;

    const loadData = async () => {
      try {
        const [credits, similar, reviews] = await Promise.all([
          fetchFromTMDB<CreditsResponse>(`/${contentType}/${id}/credits`, ""),
          fetchFromTMDB<SimilarResponse>(`/${contentType}/${id}/similar`, ""),
          fetchFromTMDB<ReviewsResponse>(`/${contentType}/${id}/reviews`, ""),
        ]);

        if (cancelled) return;

        setCast(credits.cast);
        setReviews(reviews.results);

        setSimilarCards(similar.results.slice(0, 8));
      } catch {
        setCast([]);
        setReviews([]);
        setSimilarCards([]);
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [id, contentType]);

  const addReviews = () => {
    if (!name.trim() || !content.trim()) return;

    setReviews((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        author: name,
        content,
        created_at: new Date().toISOString(),
        author_details: { avatar_path: null },
      },
    ]);

    setName("");
    setContent("");
  };

  const activeSeason = useMemo(() => {
    if (!data?.seasons?.length) return null;
    if (!currentTab) return data.seasons[0];
    return data.seasons.find((s) => s.id === currentTab) ?? data.seasons[0];
  }, [data, currentTab]);

  useEffect(() => {
    if (!id || !activeSeason || contentType !== "tv") return;

    let cancelled = false;

    fetchFromTMDB<SeasonEpisodesResponse>(
      `/tv/${id}/season/${activeSeason.season_number}`,
      "",
    ).then((seasonData) => {
      if (!cancelled) {
        setEpisodes(seasonData.episodes);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [id, activeSeason, contentType]);

  if (loading) return <p>Loading...</p>;
  if (err) return <p>Error: {err}</p>;
  if (!data) return null;
  return (
    <>
      <InfoMovie data={data} cast={cast} />
      {episodes.length > 0 && (
        <Episodes
          data={data}
          setCurrentTab={setCurrentTab}
          currentTab={currentTab}
          episodes={episodes}
        />
      )}

      <Recommended
        title="You may also like"
        hasTabs={false}
        more={false}
        dataList={similarCards}
        contentType={contentType ?? "movie"}
      />
      <Comments
        name={name}
        setName={setName}
        content={content}
        setContent={setContent}
        addReviews={addReviews}
        reviews={reviews}
      />
    </>
  );
}
