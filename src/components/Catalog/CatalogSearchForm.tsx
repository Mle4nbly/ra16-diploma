import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export interface CatalogSearchProps {
  onSearch: (query: string) => void;
}

export const CatalogSearchForm = () => {
  const url = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || null;

  const [value, setValue] = useState(() => {
    return query ? query : "";
  });

  useEffect(() => {
    setValue(() => {
      return query ? query : "";
    });
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("q", value.trim());
    } else {
      params.delete("q");
    }

    navigate(`${url.pathname}?${params.toString()}`);
  };

  return (
    <form className="catalog-search-form form-inline" onSubmit={handleSubmit}>
      <input
        className="form-control"
        value={value}
        placeholder="Поиск"
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />
    </form>
  );
};
