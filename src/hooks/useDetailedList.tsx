import { useEffect, useState } from "react";
import { fetchFromTMDB } from "../api/fetchFromTMDB";
import type { MediaType } from "../types/media";

type IdResponse = {
  results: Array<{ id: number }>;
};

export function useDetailedList<T>(
  listEndpoint: string,
  detailType: MediaType,
  limit: number,
) {
  const [dataList, setDataList] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setErr] = useState<string | null>(null);

  useEffect(() => {
    const loadNewList = async () => {
      setLoading(true);
      try {
        const data = await fetchFromTMDB<IdResponse>(
          listEndpoint,
          "&language=en-US",
        );
        const sliced = data.results.slice(0, limit);
        const detailed = await Promise.all(
          sliced.map(({ id }) =>
            fetchFromTMDB<T>(`/${detailType}/${id}`, "&language=en-US"),
          )
        );
        setDataList(detailed);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setErr(err.message || "Error fetching data");
        } else {
          setErr(String(err));
        }
      } finally {
        setLoading(false);
      }
    };
    loadNewList();
  }, [listEndpoint, detailType, limit]);

  return { dataList, loading, error };
}
