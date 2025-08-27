import { useSearchParams } from "react-router-dom";
import { Catalog } from "../components/Catalog/Catalog";
import { CatalogSearchForm } from "../components/Catalog/CatalogSearchForm";
import { useFetch } from "../hooks/useFetch";
import type { CategoryType } from "../types/data.types";
import { useLoadingItems } from "../hooks/useLoadingItems";

export const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const currentFilter = Number(searchParams.get("category")) || null;
  const query = searchParams.get("q") || null;

  const { data: categories, loading: loadingCategories } =
    useFetch<CategoryType[]>("/api/categories");
  const {
    items,
    loading: loadingItems,
    setOffset,
    hasMore,
  } = useLoadingItems("/api/items", currentFilter, query);

  return (
    <section className="catalog">
      <h2 className="text-center">Каталог</h2>
      <CatalogSearchForm />
      <Catalog
        items={items}
        categories={categories}
        currentFilter={currentFilter}
        loadingCategories={loadingCategories}
        loadingItems={loadingItems}
        onLoadMore={() => {
          setOffset(items.length);
        }}
        hasMore={hasMore}
      />
    </section>
  );
};
