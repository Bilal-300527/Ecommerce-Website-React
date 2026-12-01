import { Link } from "react-router-dom";
import { ShoppingBag, Store } from "lucide-react";
import { useCart } from "../context/cartContext";

import "../css/navbar.css";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      {/* LOGO */}
      <Link to="/" className="logo-section">
        <div className="logo-icon">
          <Store size={25} />
        </div>
        <h2 className="logo">
          My<span>Store</span>
        </h2>
      </Link>

      {/* NAV LINKS */}
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      {/* CART */}
      <Link to="/cart" className="cart-link">
        <div className="cart-icon">
          <ShoppingBag size={23} />

          <span className="cart-count">{cartCount}</span>
        </div>

        <span className="cart-text">My Cart</span>
      </Link>
    </nav>
  );
}

export default Navbar;
