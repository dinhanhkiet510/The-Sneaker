import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./checkout.css";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalPrice } = location.state || {};

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const completeOrder = async () => {
    if (!name || !email || !phone || !address || !paymentMethod) {
      alert("⚠️ Vui lòng điền đầy đủ thông tin!");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Bạn cần đăng nhập trước khi đặt hàng");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5001/checkout", {
        user_id: user.id,
        total_price: totalPrice,
        items: cartItems.map(item => ({
          id: item.id,
          price: item.price,
          quantity: item.quantity,
        })),
      });

      if (res.data.success) {
        alert("🎉 Đặt hàng thành công!");
        localStorage.removeItem("cart");
        navigate("/");
      } else {
        alert("Đặt hàng thất bại: " + res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi đặt hàng");
    }
  };

  return (
    <div className="checkout-container container mt-5 mb-5">
      <h2 className="text-center checkout-title mb-5">🛒 Checkout</h2>

      <div className="row g-4">
        {/* Customer Information */}
        <div className="col-lg-8 col-md-12">
          <div className="card shadow-lg checkout-card">
            <div className="card-body">
              <h5 className="card-title mb-4">Thông tin khách hàng</h5>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Họ và Tên</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nhập họ tên của bạn"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">Số điện thoại</label>
                  <input
                    type="tel"
                    className="form-control form-control-lg"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0123 456 789"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="address" className="form-label">Địa chỉ</label>
                  <textarea
                    className="form-control form-control-lg"
                    id="address"
                    rows="3"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Nhập địa chỉ giao hàng"
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label htmlFor="payment" className="form-label">Phương thức thanh toán</label>
                  <select
                    className="form-select form-select-lg"
                    id="payment"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="" disabled>-- Chọn phương thức --</option>
                    <option value="credit-card">💳 Thẻ tín dụng</option>
                    <option value="paypal">💲 PayPal</option>
                    <option value="bank-transfer">🏦 Chuyển khoản</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="btn btn-success btn-lg w-100 mt-3 checkout-btn"
                  onClick={completeOrder}
                >
                  Hoàn tất đơn hàng
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4 col-md-12">
          <div className="card shadow-lg checkout-summary">
            <div className="card-body">
              <h5 className="card-title mb-4">Tóm tắt đơn hàng</h5>
              <ul className="list-group mb-3">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {item.name} x {item.quantity}
                    <span>{(item.price * item.quantity).toLocaleString()} VNĐ</span>
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between fs-5 mb-3">
                <strong>Tổng cộng:</strong>
                <strong>{totalPrice ? totalPrice.toLocaleString() : "0"} VNĐ</strong>
              </div>
              <button
                className="btn btn-outline-primary w-100"
                onClick={() => navigate(-1)}
              >
               Quay lại giỏ hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
