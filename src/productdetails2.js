import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ProductDetails2() {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL
  const [product, setProduct] = useState(null); // State để lưu thông tin sản phẩm
  console.log(id);
  useEffect(() => {
    // Gọi API để lấy thông tin chi tiết sản phẩm
    axios
      .get(`/products/id?id=${id}`)
      .then((response) => {
        console.log("API Response:", response.data);
        setProduct(response.data); // Gán dữ liệu sản phẩm vào state
      })
      .catch((error) => {
        console.error("Lỗi khi lấy chi tiết sản phẩm:", error);
      });
  }, [id]);

  if (!product) {
    return <p>Loading product details...</p>; // Hiển thị khi đang tải dữ liệu
  }

  return (
    <div className="container" style={{ marginTop: "20px" }}>
      <div className="row">
        <div className="col-md-6">
          <img
            src={`./${product.image}`}
            alt={product.name}
            className="img-fluid"
          />
        </div>
        <div className="col-md-6">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <h4 style={{ color: "#FF4500" }}>
            {product.price.toLocaleString()} VNĐ
          </h4>
          <button className="btn btn-success" onClick={() => alert("Added to cart!")}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
