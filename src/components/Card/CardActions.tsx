import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export interface CardActionsProps {
  sizes: [
    {
      size: string;
      available: boolean;
    },
  ];
  onAdd: (size: string, count: number) => void;
}

export const CardActions = ({ sizes, onAdd }: CardActionsProps) => {
  const [currentSize, setCurrentSize] = useState<string | null>(null);
  const [count, setCount] = useState(1);

  const isAvailable = sizes.some((size) => size.available);

  return (
    <>
      <div className="text-center">
        <p>
          {isAvailable ? "Размеры в наличии:" : "Нет в наличии"}
          {sizes.map((size) =>
            size.available ? (
              <span
                key={uuidv4()}
                className={`catalog-item-size ${currentSize === size.size ? "selected" : ""}`}
                onClick={() => {
                  setCurrentSize(size.size);
                }}
              >
                {size.size}
              </span>
            ) : (
              ""
            ),
          )}
        </p>
        <p className={`${isAvailable ? "" : "invisible"}`}>
          Количество:{" "}
          <span className="btn-group btn-group-sm pl-2">
            <button
              className="btn btn-secondary"
              onClick={() => {
                setCount((prev) => Math.max(1, prev - 1));
              }}
            >
              -
            </button>
            <span className="btn btn-outline-primary">{count}</span>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setCount((prev) => Math.min(10, prev + 1));
              }}
            >
              +
            </button>
          </span>
        </p>
      </div>
      <button
        className={`btn btn-danger w-100 btn-lg ${isAvailable ? "" : "invisible"} ${currentSize ? "" : "disabled"}`}
        onClick={() => {
          if (!currentSize) return;
          onAdd(currentSize, count);
        }}
      >
        В корзину
      </button>
    </>
  );
};
