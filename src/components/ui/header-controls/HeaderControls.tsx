import { useContext, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../../contexts/CartContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";

export const HeaderControls = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [content, setContent] = useState("");

  const { cartItems } = useContext(CartContext)

  const navigate = useNavigate();
  const { setStoredValue: setFormData } = useLocalStorage('inputContent', { content: "" })

  const inputRef = useRef<null | HTMLInputElement>(null)

  useEffect(() => {
    if (isVisible && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isVisible])

  const handleClickOnSearch = () => {
    if (!content.trim()) {
      setIsVisible(!isVisible);
      return;
    }
    
    setFormData({ content });
    setContent("");
    navigate("/catalog.html");
    setIsVisible(false);
  }

  return (
    <div>
      <div className="header-controls-pics">
        <div data-id="search-expander" className="header-controls-pic header-controls-search" onClick={handleClickOnSearch}></div>
        <div className="header-controls-pic header-controls-cart" onClick={() => {navigate("/cart.html")}}>
          <div className={`header-controls-cart-full ${cartItems.length > 0 ? "" : "invisible"}`}>{cartItems.length}</div>
          <div className="header-controls-cart-menu"></div>
        </div>
      </div>
      <form data-id="search-form" className={`header-controls-search-form form-inline ${isVisible ? "" : "invisible"}`}>
        <input ref={inputRef} className="form-control" value={content} placeholder="Поиск" onChange={(e) => {setContent(e.target.value)}}/>
      </form>
    </div>
  )
}