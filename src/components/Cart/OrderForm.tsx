import { useState } from "react";
import type { CartItem } from "../../types/data.types";
import { Preloader } from "../../layouts/Preloader";
import { useApi } from "../../hooks/useApi";

export const OrderForm = ({
  items,
  onClear,
}: {
  items: CartItem[];
  onClear: () => void;
}) => {
  const [validated, setValidated] = useState(false);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [agreement, setAgreement] = useState(false);

  const { loading, error, sendData } = useApi("/api/order");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    e.preventDefault();

    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);

    const result = await sendData("POST", {
      owner: { phone, address },
      items,
    });

    if (!error && result) onClear();
  };

  return (
    <section className="order">
      <h2 className="text-center">Оформить заказ</h2>
      {loading ? (
        <Preloader />
      ) : (
        <div
          className="card"
          style={{
            maxWidth: "30rem",
            margin: "0 auto",
          }}
        >
          <form
            onSubmit={handleSubmit}
            className={`card-body needs-validation ${validated ? "was-validated" : ""}`}
            noValidate
          >
            <div className="form-group">
              <label htmlFor="phone">Телефон</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                }}
                className="form-control"
                id="phone"
                placeholder="Ваш телефон"
                required
              />
              <div className="invalid-feedback">
                Пожалуйста, заполните телефон
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="address">Адрес доставки</label>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                }}
                className="form-control"
                id="address"
                placeholder="Адрес доставки"
                required
              />
              <div className="invalid-feedback">
                Пожалуйста, заполните адрес доставки
              </div>
            </div>
            <div className="form-group form-check">
              <input
                checked={agreement}
                onChange={(e) => setAgreement(e.target.checked)}
                type="checkbox"
                className="form-check-input"
                id="agreement"
                required
              />
              <label className="form-check-label" htmlFor="agreement">
                Согласен с правилами доставки
              </label>
              <div className="invalid-feedback">
                Нужно согласиться с правилами
              </div>
            </div>
            <button type="submit" className="btn btn-outline-secondary">
              Оформить
            </button>
          </form>
        </div>
      )}
    </section>
  );
};
