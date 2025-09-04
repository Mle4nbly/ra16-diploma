export interface CategoryType {
  id: number;
  title: string;
}

export interface ItemType {
  id: number;
  title: string;
  price: number;
  images: string;
}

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

export type CartItem = {
  id: number;
  title: string;
  size: string;
  count: number;
  price: number;
};
