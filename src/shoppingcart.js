import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./shoppingcart.css";

export default function ShoppingCart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleRemoveItem = (id) => {
    const newCartItems = cartItems.filter((item) => item.id !== id);
    setCartItems(newCartItems);
    localStorage.setItem("cart", JSON.stringify(newCartItems));
  };

  return (
    <div className="shopping-cart container mt-5">
      <h2 className="cart-title text-center mb-4">🛒 Your Shopping Cart</h2>
      <div className="row">
        <div className="col-lg-8 col-md-12 mb-4">
          {cartItems.length > 0 ? (
            <table className="table table-hover align-middle cart-table">
              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Remove</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="cart-row">
                    <td>{item.name}</td>
                    <td>{item.price.toLocaleString()} VNĐ</td>
                    <td>{item.quantity}</td>
                    <td>{(item.price * item.quantity).toLocaleString()} VNĐ</td>
                    <td>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        ✖
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-cart text-center p-4">
              <h5>Your cart is empty 😢</h5>
              <Link to="/" className="btn btn-primary mt-3">
                Go Shopping
              </Link>
            </div>
          )}
        </div>

        <div className="col-lg-4 col-md-12">
          <div className="card summary-card shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-center mb-3">Cart Summary</h5>
              <div className="d-flex justify-content-between mb-2 fw-bold">
                <span>Total Price:</span>
                <span className="text-success">
                  {totalPrice.toLocaleString()} VNĐ
                </span>
              </div>
              <hr />
              <Link to="/checkout" state={{ totalPrice }}>
                <button
                  className="btn btn-success w-100 mt-2 checkout-btn"
                  disabled={cartItems.length === 0}
                >
                  Proceed to Checkout
                </button>
              </Link>
              <Link
                to="/"
                className="btn btn-link d-block mt-3 text-center back-link"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
