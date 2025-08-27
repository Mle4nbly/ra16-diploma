import { useSearchParams } from "react-router-dom";
import { Catalog } from "../components/Catalog/Catalog";
import { useFetch } from "../hooks/useFetch";
import type { CategoryType, ItemType } from "../types/data.types";
import { useLoadingItems } from "../hooks/useLoadingItems";
import { TopSalesList } from "../components/TopSales/TopSalesList";

export const HomePage = () => {
  const [searchParams] = useSearchParams();
  const currentFilter = Number(searchParams.get("category")) || null;

  const { data: topSales, loading: topSalesLoading } =
    useFetch<ItemType[]>("/api/top-sales");
  const { data: categories, loading: loadingCategories } =
    useFetch<CategoryType[]>("/api/categories");
  const {
    items,
    loading: loadingItems,
    setOffset,
    hasMore,
  } = useLoadingItems("/api/items", currentFilter, null);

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
