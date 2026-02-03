import { useCallback, useEffect, useState } from "react";
import { fetchFromTMDB } from "../api/fetchFromTMDB";
import type { ContentCard } from "../types/media";

type PagedResponse = {
  page: number;
  total_pages: number;
  results: ContentCard[];
};

export function useInfiniteMedia(endpoint: string) {
  const [items, setItems] = useState<ContentCard[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    setError(null);
  }, [endpoint]);

  useEffect(() => {
    if (!hasMore) return;

    const controller = new AbortController();

    const load = async () => {
      setLoading(true);

      try {
        const data = await fetchFromTMDB<PagedResponse>(
          `${endpoint}?language=en-US&page=${page}`,
          "",
          controller.signal,
        );

        const normalized = data.results
          .filter((item) => Boolean(item.poster_path))
          .map((item) => ({
            ...item,
            overview: item.overview ?? "",
            vote_average: item.vote_average ?? 0,
            poster_path: item.poster_path ?? "",
          }));

        setItems((prev) => {
          const existing = new Set(prev.map((item) => item.id));
          const merged = [...prev];

          for (const item of normalized) {
            if (!existing.has(item.id)) {
              merged.push(item);
              existing.add(item.id);
            }
          }

          return merged;
        });

        setHasMore(data.page < data.total_pages);
      } catch (err: unknown) {
        const isAbort = err instanceof DOMException && err.name === "AbortError";
        if (!isAbort) {
          setError(err instanceof Error ? err.message : "Failed to load");
        }
      } finally {
        setLoading(false);
      }
    };

    load();

    return () => controller.abort();
  }, [endpoint, page, hasMore]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [loading, hasMore]);

  return { items, loading, error, hasMore, loadMore };
}
