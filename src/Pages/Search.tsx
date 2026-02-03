import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import Recommended from "./Home/Recommended";
import { fetchFromTMDB } from "../api/fetchFromTMDB";
import type { ContentCard, MediaType } from "../types/media";

type SearchResult = {
  id: number;
  media_type: "movie" | "tv" | "person";
  poster_path: string | null;
  backdrop_path: string | null;
  overview?: string;
  vote_average?: number;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
};

type SearchResponse = {
  results: SearchResult[];
};

type SearchMediaResult = SearchResult & { media_type: MediaType };

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [inputValue, setInputValue] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ContentCard[]>([]);
  const [typeById, setTypeById] = useState<Record<number, MediaType>>({});

  const query = searchParams.get("q")?.trim() ?? "";

  useEffect(() => {
    setInputValue(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setTypeById({});
      setError(null);
      return;
    }

    const controller = new AbortController();

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchFromTMDB<SearchResponse>(
          "/search/multi",
          `&language=en-US&query=${encodeURIComponent(query)}&page=1&include_adult=false`,
          controller.signal,
        );

        const normalized = data.results
          .filter(
            (item): item is SearchMediaResult =>
              (item.media_type === "movie" || item.media_type === "tv") &&
              Boolean(item.poster_path),
          )
          .slice(0, 12);

        const mapped: ContentCard[] = normalized.map((item) => ({
          id: item.id,
          poster_path: item.poster_path ?? "",
          backdrop_path: item.backdrop_path ?? undefined,
          overview: item.overview ?? "",
          vote_average: item.vote_average ?? 0,
          title: item.title,
          name: item.name,
          release_date: item.release_date,
          first_air_date: item.first_air_date,
        }));

        const typeMap: Record<number, MediaType> = {};
        for (const item of normalized) {
          typeMap[item.id] = item.media_type;
        }

        setResults(mapped);
        setTypeById(typeMap);
      } catch (err: unknown) {
        const isAbort = err instanceof DOMException && err.name === "AbortError";
        if (!isAbort) {
          setError(err instanceof Error ? err.message : "Failed to load");
          setResults([]);
          setTypeById({});
        }
      } finally {
        setLoading(false);
      }
    };

    load();

    return () => controller.abort();
  }, [query]);

  const title = useMemo(() => {
    if (!query) return "Search";
    return `Search: ${query}`;
  }, [query]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = inputValue.trim();
    if (!next) {
      setSearchParams({});
      return;
    }
    setSearchParams({ q: next });
  };

  return (
    <section className="pt-10">
      <div className="container px-4 mx-auto my-0">
        <form onSubmit={onSubmit} className="mb-8">
          <input
            className="w-full px-4 py-3 text-black bg-white rounded-3xl placeholder:text-black"
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Search movies or series..."
          />
        </form>
      </div>

      <Recommended
        title={title}
        hasTabs={false}
        more={false}
        dataList={results}
        resolveContentType={(item) => typeById[item.id] ?? "movie"}
      />

      <div className="container px-4 pb-16 mx-auto my-0">
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && query && results.length === 0 && (
          <p>Nothing found</p>
        )}
      </div>
    </section>
  );
}
