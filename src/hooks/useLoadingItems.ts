import { useEffect, useRef, useState } from "react";
import type { ItemType } from "../types/data.types";

export const useLoadingItems = (
  endpoint: string,
  filterId: number | null,
  query: string | null,
) => {
  const [items, setItems] = useState<ItemType[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setOffset(0);
    setItems([]);
  }, [filterId, query]);

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    setLoading(true);
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000${endpoint}?${filterId ? `categoryId=${filterId}` : ""}&${offset ? `offset=${offset}` : ""}&${query ? `q=${query}` : ""}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Response is not ok!");
        const newData = await response.json();
        setItems((prev) => [...prev, ...newData]);
        setHasMore(newData.length >= 6);
      } catch (error) {
        if ((error as any).name !== "AbortError") {
          console.log(error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [offset, filterId, query]);

  return { items, loading, hasMore, setOffset };
};
