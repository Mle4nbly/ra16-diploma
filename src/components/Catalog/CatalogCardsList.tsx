import type { ItemType } from "../../types/data.types";
import { CatalogCard } from "./CatalogCard";

export interface CatalogCardListProps {
  items: ItemType[];
}

export const CatalogCardsList = ({ items }: CatalogCardListProps) => {
  return (
    <div className="row">
      {items.map((item) => (
        <CatalogCard
          key={item.id}
          id={item.id}
          title={item.title}
          price={item.price}
          images={item.images}
        />
      ))}
    </div>
  );
};
