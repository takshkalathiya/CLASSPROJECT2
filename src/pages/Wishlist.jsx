import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';
import './Wishlist.css';

function Wishlist() {
  const { wishlistItems, removeFromWishlist, setWishlistItems } = useContext(WishlistContext);
  const { setCartItems } = useContext(CartContext);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
    removeFromWishlist(product.id);
  };

  const addAllToCart = () => {
    setCartItems(prev => {
      let newCart = [...prev];
      wishlistItems.forEach(wItem => {
        const existingIndex = newCart.findIndex(i => i.id === wItem.id);
        if (existingIndex !== -1) {
          newCart[existingIndex] = {
            ...newCart[existingIndex],
            quantity: newCart[existingIndex].quantity + 1
          };
        } else {
          newCart.push({ ...wItem, quantity: 1 });
        }
      });
      return newCart;
    });
    setWishlistItems([]);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <h2>Your wishlist is empty</h2>
        <Link to="/products" className="btn btn--primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="wishlist">
      <h1>My Wishlist</h1>
      <div className="wishlist__grid">
        {wishlistItems.map(product => (
          <div key={product.id} className="wishlist-item">
            <img src={product.images[0]} alt={product.title} />
            <div className="wishlist-item__info">
              <h3>{product.title}</h3>
              <p>${product.price.toFixed(2)}</p>
              <div className="wishlist-item__actions">
                <button className="btn--small" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
                <button
                  className="btn--small btn--danger"
                  onClick={() => removeFromWishlist(product.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn--primary" onClick={addAllToCart}>
        Add All to Cart
      </button>
    </div>
  );
}

export default Wishlist;