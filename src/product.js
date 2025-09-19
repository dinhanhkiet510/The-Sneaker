import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

export default function ProductList() {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]); // State để lưu danh sách sản phẩm
  const { category } = useParams(); // Lấy category từ URL

  // Load giỏ hàng từ localStorage khi component được render
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);

    // Gọi API để lấy sản phẩm theo danh mục
    if (category) {
      axios
        .get(`/products/category?category=${category}`)
        .then((response) => {
          setProducts(response.data.products);
        })
        .catch((error) => {
          console.error("Lỗi khi lấy sản phẩm:", error);
        });
    }
  }, [category]); // Gọi lại khi "category" thay đổi

  // Hàm xử lý thêm sản phẩm vào giỏ hàng
  const handleAddToCart = (product) => {
    const newCartItems = [...cartItems, { ...product, quantity: 1 }];
    setCartItems(newCartItems);

    // Lưu giỏ hàng vào localStorage
    localStorage.setItem("cart", JSON.stringify(newCartItems));
  };

  // Xử lý banner dựa trên category
  const getBannerImage = () => {
    switch (category) {
      case "nike":
        return "/hinh1/nike-logo-nike-icon-free-free-vector.jpg"; // Đường dẫn trực tiếp từ thư mục public
      case "adidas":
        return "/hinh1/WEB-Banner-adidas-performance.jpg"; // Đường dẫn trực tiếp từ thư mục public
      case "mlb":
        return "/hinh1/627774.jpg"; // Đường dẫn trực tiếp từ thư mục public
      case "puma":
        return "/hinh1/186153b44d408d68738794ee51704837.jpg"; // Đường dẫn trực tiếp từ thư mục public
      default:
        return "/hinh1/default-banner.jpg"; // Hình ảnh mặc định
    }
  };

  return (
    <div className="row" style={{ background: "#2F4F4F" }}>
      <div className="row">
        <img src={getBannerImage()} alt="Logo" />
      </div>
      <h3
        style={{
          marginTop: "20px",
          textAlign: "center",
          color: "#FFA500",
        }}
      >
        {category ? category.toUpperCase() : "SẢN PHẨM"}
      </h3>

      <div className="row" style={{ marginBottom: "30px" }}>
        {Array.isArray(products) && products.length > 0 ? (
          products.map((product, index) => (
            <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3 g-4">
              <div className="card h-100">
                <img
                  src={`/${product.image}`} // Đường dẫn trực tiếp từ API
                  className="card-img-top"
                  alt={product.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">
                    {product.price.toLocaleString()} VNĐ
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(product)}
                  >
                    Buy
                  </button>
                  <Link to={`/product/${product.id}`}>
                    <button className="btn btn-primary">Details</button>
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </div>
      <hr />
    </div>
  );
}
