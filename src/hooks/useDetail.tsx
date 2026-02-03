import { useEffect, useState } from "react";
import { fetchFromTMDB } from "../api/fetchFromTMDB";
import type { MediaType } from "../types/media";

export function useDetail<T>(detailType: MediaType, id: number) {
  const [dataItem, setDataItem] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const loadNewList = async () => {
      setLoading(true);
      try {
        const data = await fetchFromTMDB<T>(
          `/${detailType}/${id}`,
          "&language=en-US",
        );
        setDataItem(data);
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
  }, [id, detailType]);

  return { dataItem, loading, error };
}
