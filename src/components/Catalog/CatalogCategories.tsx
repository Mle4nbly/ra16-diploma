import { NavLink, useLocation, useSearchParams } from "react-router-dom";
import type { CategoryType } from "../../types/data.types";

export interface CatalogCategoriesProps {
  categories: CategoryType[];
  currentFilter: string | null;
}

export const CatalogCategories = ({
  categories,
  currentFilter,
}: CatalogCategoriesProps) => {
  const url = useLocation();
  const [searchParams] = useSearchParams();

  const buildLink = (categoryId: number | null) => {
    const params = new URLSearchParams(searchParams);

    if (categoryId) {
      params.set("category", categoryId.toString());
    } else {
      params.delete("category");
    }

    return `${url.pathname}?${params.toString()}`;
  };

  return (
    <ul className="catalog-categories nav justify-content-center">
      <li className="nav-item">
        <NavLink
          to={buildLink(null)}
          className={() => (!currentFilter ? "nav-link active" : "nav-link")}
        >
          Все
        </NavLink>
      </li>
      {categories.map((category) => (
        <li key={category.id} className="nav-item">
          <NavLink
            to={buildLink(category.id)}
            className={() =>
              Number(currentFilter) === category.id
                ? "nav-link active"
                : "nav-link"
            }
          >
            {category.title}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};
