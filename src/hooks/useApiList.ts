import { useCallback, useEffect, useRef, useState } from "react";

type FetchOpts = RequestInit & {
  pagination?: boolean;
  filter?: string | null;
  query?: string | null;
};

export const useApiList = <T>(endpoint: string, opts: FetchOpts = {}) => {
  const {
    pagination = false,
    filter = null,
    query = null,
    ...fetchOpts
  } = opts;

  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const abortRef = useRef<AbortController | null>(null);

  const buildParams = useCallback(() => {
    const params = new URLSearchParams();

    if (pagination && offset) params.append("offset", String(offset));
    if (query) params.append("q", query);
    if (filter) params.append("categoryId", filter);

    return params.toString();
  }, [filter, offset, pagination, query]);

  useEffect(() => {
    setOffset(0);
    setData([]);
  }, [query, filter]);

  useEffect(() => {
    if (!endpoint) return;

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = buildParams();
        const url = `http://localhost:3000${endpoint}${
          params ? `?${params}` : ""
        }`;

        console.log(url);
        const response = await fetch(url, {
          signal: controller.signal,
          ...fetchOpts,
        });
        if (!response.ok) throw new Error("Ошибка запроса");

        const jsonData = await response.json();
        if (pagination) {
          if (Array.isArray(jsonData)) {
            setData((prev) =>
              offset === 0 ? jsonData : [...(prev as T[]), ...jsonData],
            );
            setHasMore(jsonData.length === 6);
          } else {
            setData(jsonData);
          }
        } else {
          setData(jsonData);
        }
      } catch (error: unknown) {
        if (error instanceof Error) {
          if (error.name !== "AbortError") {
            setError(error.message);
          } 
        } else {
          setError('Неопознанная ошибка')
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [endpoint, filter, query, offset, fetchOpts, pagination, buildParams]);

  return { data, loading, error, offset, hasMore, setOffset };
};
