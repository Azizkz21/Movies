import { useEffect, useState } from "react";
import { fetchFromTMDB } from "../api/fetchFromTMDB";

export type DetailEndpoint =
  | "/trending/all/week"
  | "/genre/movie/list"
  | "/genre/tv/list";

export function useHomeData<T>(endpoint: DetailEndpoint) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setErr] = useState<string | null>(null);
  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchFromTMDB<T>(endpoint, "&language=en-US");
        if (isMounted) {
          setData(res);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setErr(err instanceof Error ? err.message : "Error fetching data");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadData();
    return () => {
      isMounted = false;
    };
  }, [endpoint]);
  return { data, loading, error };
}
