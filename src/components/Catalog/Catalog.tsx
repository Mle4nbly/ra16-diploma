import type { CategoryType, ItemType } from "../../types/data.types";
import { CatalogCategories } from "./CatalogCategories";
import { CatalogCardsList } from "./CatalogCardsList";

export interface CatalogProps {
  items: ItemType[] | null;
  categories: CategoryType[] | null;
  loadingItems: boolean;
  loadingCategories: boolean;
  currentFilter: number | null;
  hasMore: boolean;
  onLoadMore: () => void;
}

export const Catalog = ({
  items,
  categories,
  loadingItems,
  loadingCategories,
  currentFilter,
  hasMore,
  onLoadMore,
}: CatalogProps) => {
  if (!categories) return <p>Error 505</p>;
  if (!items) return <p>No availabel data</p>;

  return (
    <>
      {loadingCategories || loadingItems ? (
        <div className="preloader">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      ) : (
        <>
          <CatalogCategories
            categories={categories}
            currentFilter={currentFilter}
          />
          <CatalogCardsList items={items} />
          <div className="text-center">
            <button
              className={`btn btn-outline-primary ${hasMore ? "" : "invisible"}`}
              onClick={onLoadMore}
            >
              Загрузить ещё
            </button>
          </div>
        </>
      )}
    </>
  );
};
