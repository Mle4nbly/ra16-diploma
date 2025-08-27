import { useEffect, useState } from "react";

export const useFetch = <T>(url: string, opts?: {}) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000${url.trim()}`,
          opts,
        );
        if (!response.ok) throw new Error("Response is not ok");
        const fetchData = await response.json();
        setData(fetchData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading };
};
