import { Catalog } from "../components/Catalog/Catalog";
import { TopSalesList } from "../components/TopSales/TopSalesList";

import { useSearchParams } from "react-router-dom";
import { useApiList } from "../hooks/useApiList";

import type { CategoryType, ItemType } from "../types/data.types";

export const HomePage = () => {
  const [searchParams] = useSearchParams();
  const currentFilter = searchParams.get("category") || null;

  const { data: topSales, loading: topSalesLoading } =
    useApiList<ItemType>("/api/top-sales");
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
    query: null,
  });

  return (
    <>
      {topSales ? (
        <section className="top-sales">
          <h2 className="text-center">Хиты продаж!</h2>
          <TopSalesList items={topSales} loading={topSalesLoading} />
        </section>
      ) : (
        <></>
      )}
      <section className="catalog">
        <h2 className="text-center">Каталог</h2>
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
    </>
  );
};
