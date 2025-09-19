import React, { useState } from "react";
import './narbarcss.css';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import logoImage from './hinh1/R.png';

const NavBar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  // Hàm xử lý khi gõ chữ
  const handleChange = async (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5001/products/search?q=${encodeURIComponent(value)}`
      );
      setSuggestions(res.data.products);
    } catch (err) {
      console.error("Lỗi tìm kiếm:", err);
    }
  };

  // Khi chọn sản phẩm trong gợi ý
  const handleSelect = (id) => {
    setSearchQuery(""); // reset input
    setSuggestions([]); // ẩn gợi ý
    navigate(`/productdetails/${id}`);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-body-tertiary ">
      <div className="container-fluid">
        <Link
          className="navbar-brand"
          to="/"
          style={{ color: "#FFA500", fontWeight: "bold" }}
        >
          THE SNEAKER
        </Link>
        <div className="navbar-logo mx-auto">
          <img src={logoImage} alt="Logo" />
        </div>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav ms-auto">
            {/* Các menu khác */}
            <li className="nav-item"><Link className="nav-link" to="/">Trang Chủ</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/aboutus">Về Chúng Tôi</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Liên Hệ</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/login">Đăng Nhập</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/shoppingcart">Giỏ Hàng</Link></li>
          </ul>

          {/* 🔎 Thanh tìm kiếm có gợi ý */}
          <div className="search-container ms-lg-3 mt-3 mt-lg-0">
            <input
              className="form-control search-input"
              type="text"
              placeholder="Tìm sản phẩm..."
              value={searchQuery}
              onChange={handleChange}
            />
            {suggestions.length > 0 && (
              <ul className="suggestions-list">
                {suggestions.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className="suggestion-item"
                  >
                    <img src={item.image} alt={item.name} className="suggestion-img" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
