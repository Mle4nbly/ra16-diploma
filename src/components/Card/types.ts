import type { ItemType } from "../../types/data.types";

export interface CardItemType extends ItemType {
  sku: string;
  manufacturer: string;
  color: string;
  material: string;
  season: string;
  reason: string;
  heelsize: string;
  oldPrice: number;
  sizes: [
    {
      size: string;
      available: boolean;
    },
  ];
}
