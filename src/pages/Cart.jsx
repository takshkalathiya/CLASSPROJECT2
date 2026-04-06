import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const { cartItems, setCartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const updateQty = (id, delta) => {
    setCartItems(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? (subtotal > 500 ? 0 : 49) : 0;
  const total = subtotal + shipping;

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h2 className="cart-empty__title">Your cart is empty</h2>
        <p className="cart-empty__sub">
          Looks like you haven't added anything yet.
        </p>
        <button
          className="cart-empty__btn"
          onClick={() => navigate('/products')}
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart__header">
        <h1 className="cart__title">Shopping Cart</h1>
        <span className="cart__count">
          {cartItems.length} item{cartItems.length > 1 ? 's' : ''}
        </span>
      </div>

      <div className="cart__layout">
        <div className="cart__items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item__image-wrap">
                <img
                  className="cart-item__image"
                  src={item.thumbnail || item.images?.[0]}
                  alt={item.title}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/150?text=No+Image";
                  }}
                />
              </div>

              <div className="cart-item__info">
                <p className="cart-item__category">{item.category}</p>
                <h3 className="cart-item__title">{item.title}</h3>
                <p className="cart-item__unit-price">
                  ${item.price.toFixed(2)} each
                </p>
              </div>

              <div className="cart-item__controls">
                <div className="cart-item__qty">
                  <button
                    className="cart-item__qty-btn"
                    onClick={() => updateQty(item.id, -1)}
                  >
                    −
                  </button>
                  <span className="cart-item__qty-num">{item.quantity}</span>
                  <button
                    className="cart-item__qty-btn"
                    onClick={() => updateQty(item.id, 1)}
                  >
                    +
                  </button>
                </div>

                <p className="cart-item__subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  className="cart-item__remove"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <button
            className="cart__continue"
            onClick={() => navigate('/products')}
          >
            ← Continue Shopping
          </button>
        </div>

        <div className="cart__summary">
          <h2 className="cart__summary-title">Order Summary</h2>
          <div className="cart__summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart__summary-row">
            <span>Shipping</span>
            <span className={shipping === 0 ? 'cart__free' : ''}>
              {shipping === 0 ? 'Free' : `$${shipping}`}
            </span>
          </div>
          {shipping > 0 && (
            <p className="cart__shipping-note">
              Add ${(500 - subtotal).toFixed(2)} more for free shipping
            </p>
          )}
          <div className="cart__summary-divider" />
          <div className="cart__summary-row cart__summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            className="cart__checkout-btn"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;