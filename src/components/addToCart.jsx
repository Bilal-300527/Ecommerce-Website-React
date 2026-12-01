import { useCart } from "../context/cartContext";
import { Trash2, Plus, Minus } from "lucide-react";

import "../css/addToCart.css";

function AddToCart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } =
    useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <section className="cart-section">
      <div className="cart-container">
        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your Cart is Empty!</h2>
            <p>Add some products to your cart.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-details">
                    <h3>{item.name}</h3>

                    <p>${item.price}</p>

                    <div className="quantity-controls">
                      <button onClick={() => decreaseQuantity(item.id)}>
                        <Minus size={16} />
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => increaseQuantity(item.id)}>
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="cart-actions">
                    <h3>${item.price * item.quantity}</h3>

                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={18} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <h2>Total: ${totalPrice}</h2>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default AddToCart;
