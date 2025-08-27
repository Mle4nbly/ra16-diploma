import { NavLink } from "react-router-dom";
import type { ItemType } from "../../types/data.types";

export const CatalogCard = ({ id, images, title, price }: ItemType) => {
  return (
    <div className="col-4">
      <div className="card">
        <img src={images[0]} className="card-img-top img-fluid" alt={title} />
        <div className="card-body">
          <p className="card-text">{title}</p>
          <p className="card-text">{price} руб.</p>
          <NavLink to={`/catalog/${id}`} className="btn btn-outline-primary">
            Заказать
          </NavLink>
        </div>
      </div>
    </div>
  );
};
