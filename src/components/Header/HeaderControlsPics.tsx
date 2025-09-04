import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../contexts/CartContext/CartContext";

export const HeaderControlsPics = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [content, setContent] = useState("");

  const { cartItems } = useContext(CartContext);

  const navigate = useNavigate();

  const inputRef = useRef<null | HTMLInputElement>(null);

  useEffect(() => {
    if (isVisible && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isVisible]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setIsVisible(!isVisible);
      return;
    }

    setContent("");
    navigate(`/catalog?q=${content.trim()}`);
    setIsVisible(false);
  };

  return (
    <div>
      <div className="header-controls-pics">
        <div
          data-id="search-expander"
          className="header-controls-pic header-controls-search"
          onClick={handleSubmit}
        ></div>
        <div
          className="header-controls-pic header-controls-cart"
          onClick={() => {
            navigate("/cart");
          }}
        >
          <div
            className={`header-controls-cart-full ${cartItems.length > 0 ? "" : "invisible"}`}
          >
            {cartItems.length}
          </div>
          <div className="header-controls-cart-menu"></div>
        </div>
      </div>
      <form
        data-id="search-form"
        className={`header-controls-search-form form-inline ${isVisible ? "" : "invisible"}`}
        onSubmit={handleSubmit}
      >
        <input
          ref={inputRef}
          className="form-control"
          value={content}
          placeholder="Поиск"
          onChange={(e) => {
            setContent(e.target.value);
          }}
        />
      </form>
    </div>
  );
};
