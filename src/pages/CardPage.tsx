import { useParams } from "react-router-dom";
import { CardActions } from "../components/Card/CardActions";
import { ProductTable } from "../components/Card/ProductTable";
import { useFetch } from "../hooks/useFetch";
import type { CardItemType } from "../components/Card/types";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

export const CardPage = () => {
  const { cartItems, addToCart } = useContext(CartContext);

  const { id } = useParams();
  const { data: item, loading } = useFetch<CardItemType>(`/api/items/${id}`);

  if (!item) return <p>Oh fuck...</p>;

  const handleAddItem = (size: string, count: number) => {
    console.log(cartItems);

    addToCart({
      id: item.id,
      title: item.title,
      size,
      count,
      price: item.price,
    });
  };

  return (
    <section className="catalog-item">
      {loading ? (
        <div className="preloader">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      ) : (
        <>
          <h2 className="text-center">{item.title}</h2>
          <div className="row">
            <div className="col-5">
              <img src={`${item.images[0]}`} className="img-fluid" alt="" />
            </div>
            <div className="col-7">
              <ProductTable
                article={item.sku}
                manufacturer={item.manufacturer}
                color={item.color}
                material={item.color}
                season={item.season}
                reason={item.reason}
              />
              <CardActions sizes={item.sizes} onAdd={handleAddItem} />
            </div>
          </div>
        </>
      )}
    </section>
  );
};
