import type { ItemType } from "../../types/data.types";
import { CatalogCardsList } from "../Catalog/CatalogCardsList";

export interface TopSalesProps {
  items: ItemType[];
  loading: boolean;
}

export const TopSalesList = ({ items, loading }: TopSalesProps) => {
  return (
    <>
      {loading ? (
        <div className="preloader">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      ) : (
        <>
          <CatalogCardsList items={items} />
        </>
      )}
    </>
  );
};
