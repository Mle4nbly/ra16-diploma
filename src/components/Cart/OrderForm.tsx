import { useState } from "react";
import type { CartItem } from "../../contexts/CartContext";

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
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    e.preventDefault();

    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true)
      return;
    }

    setValidated(true)
    setLoading(true);

    try {
      const responce = await fetch("http://localhost:3000/api/order", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          owner: { phone, address },
          items,
        }),
      });
      if (!responce.ok) throw new Error("response is not ok");
      onClear();
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }

    setValidated(true);
  };

  return (
    <section className="order">
      <h2 className="text-center">Оформить заказ</h2>
      {loading ? (
        <div className="preloader">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      ) : (
        <div className="card" style={{
          maxWidth: "30rem",
          margin: "0 auto"
        }}>
          <form onSubmit={handleSubmit} className={`card-body needs-validation ${validated ? "was-validated" : ""}`} noValidate>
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
