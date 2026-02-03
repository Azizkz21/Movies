import { useEffect, useState } from "react";
import type { Category } from "../types/media";
import { fetchFromTMDB } from "../api/fetchFromTMDB";

type ResultsResponse<T> = {
  results: T[];
};

export function useRecommended<T>(category: Category, limit: number) {
  const [dataItem, setDataItem] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setErr] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      let endpoint: string;

      if (category === "movies") {
        endpoint = "/movie/now_playing";
      } else if (category === "series") {
        endpoint = "/tv/on_the_air";
      } else {
        endpoint = "/discover/movie?with_genres=16";
      }

      try {
        const data = await fetchFromTMDB<ResultsResponse<T>>(
          endpoint,
          "&language=en-US",
          controller.signal,
        );
        setDataItem(data.results.slice(0, limit));
      } catch (err: unknown) {
        const isAbort = err instanceof DOMException && err.name === "AbortError";
        if (!isAbort) {
          setErr("Failed to load");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
  }, [category, limit]);

  return { dataItem, loading, error };
}
