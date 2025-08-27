import { Preloader } from "../../layouts/Preloader";
import type { ItemType } from "../../types/data.types";
import { CatalogCardsList } from "../Catalog/CatalogCardsList";

export interface TopSalesListProps {
  items: ItemType[];
  loading: boolean;
}

export const TopSalesList = ({ items, loading }: TopSalesListProps) => {
  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        <>
          <CatalogCardsList items={items} />
        </>
      )}
    </>
  );
};
