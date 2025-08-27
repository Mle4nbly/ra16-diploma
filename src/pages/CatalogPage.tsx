import { Catalog } from "../components/Catalog/Catalog";
import { CatalogSearchForm } from "../components/Catalog/CatalogSearchForm";

import { useApiList } from "../hooks/useApiList";
import { useSearchParams } from "react-router-dom";

import type { CategoryType, ItemType } from "../types/data.types";

export const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const currentFilter = searchParams.get("category") || null;
  const query = searchParams.get("q") || null;

  const { data: categories, loading: loadingCategories } =
    useApiList<CategoryType>("/api/categories");
  const {
    data: items,
    loading: loadingItems,
    setOffset,
    hasMore,
  } = useApiList<ItemType>("/api/items", {
    pagination: true,
    filter: currentFilter,
    query: query,
  });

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
