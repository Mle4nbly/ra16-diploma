import { v4 as uuidv4 } from "uuid";

import type { CartItem } from "../../contexts/CartContext";
import { NavLink } from "react-router-dom";

export interface CartTableProps {
  items: CartItem[];
  onDelete: (id: number, size: string) => void;
}

export const CartTable = ({ items, onDelete }: CartTableProps) => {
  const total = items.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <section className="cart">
      <h2 className="text-center">Корзина</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Название</th>
            <th scope="col">Размер</th>
            <th scope="col">Кол-во</th>
            <th scope="col">Стоимость</th>
            <th scope="col">Итого</th>
            <th scope="col">Действия</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={uuidv4()}>
              <td scope="row">{index + 1}</td>
              <td>
                <NavLink to={`/catalog/${item.id}`}>{item.title}</NavLink>
              </td>
              <td>{item.size}</td>
              <td>{item.count}</td>
              <td>{item.price} руб.</td>
              <td>{item.price * item.count} руб.</td>
              <td>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => {
                    onDelete(item.id, item.size);
                  }}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
          <tr>
            <td colSpan={5} className="text-end">
              Общая стоимость
            </td>
            <td>{total} руб.</td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};
