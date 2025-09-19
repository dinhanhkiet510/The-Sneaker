import React, { useEffect, useState } from "react";
import axios from "axios";
import "./admin.css";

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("products");

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Lấy danh sách sản phẩm
  const fetchProducts = async () => {
    try {
      setLoadingProducts(true);
      const res = await axios.get("http://localhost:5001/admin/products");
      if (res.data.success) setProducts(res.data.products);
      else setError("Không thể tải danh sách sản phẩm");
    } catch (err) {
      console.error(err);
      setError("Lỗi khi tải sản phẩm");
    } finally {
      setLoadingProducts(false);
    }
  };

  // Lấy danh sách đơn hàng
  const fetchOrders = async () => {
    try {
      setLoadingOrders(true);
      const res = await axios.get("http://localhost:5001/admin/orders");
      if (res.data.success) setOrders(res.data.orders);
      else setError("Không thể tải đơn hàng");
    } catch (err) {
      console.error(err);
      setError("Lỗi khi tải đơn hàng");
    } finally {
      setLoadingOrders(false);
    }
  };

  const statusBadge = (status) => {
    switch (status) {
      case "pending":
        return "bg-warning text-dark";
      case "paid":
        return "bg-success";
      case "shipped":
        return "bg-info";
      case "completed":
        return "bg-primary";
      case "cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="admin-container container py-4">
      <h2 className="mb-4 text-center fw-bold">Admin Dashboard</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Tabs */}
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "products" ? "active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            Quản lý sản phẩm ({products.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            Quản lý đơn hàng ({orders.length})
          </button>
        </li>
      </ul>

      {/* Tab Content */}
      {activeTab === "products" && (
        <div className="products-tab">
          {loadingProducts ? (
            <p>Đang tải sản phẩm...</p>
          ) : products.length === 0 ? (
            <p>Chưa có sản phẩm</p>
          ) : (
            <div className="row">
              {products.map((p) => (
                <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={p.id}>
                  <div className="card h-100 shadow-sm">
                    <img
                      src={p.image || "/placeholder.png"}
                      alt={p.name}
                      className="card-img-top"
                      style={{ height: 180, objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{p.name}</h5>
                      <p className="card-text text-muted">{p.brand}</p>
                      <p className="fw-bold text-success">
                        {Number(p.price).toLocaleString()} đ
                      </p>
                      <span
                        className={`badge ${
                          p.stock > 0 ? "bg-success" : "bg-danger"
                        }`}
                      >
                        {p.stock > 0 ? `Còn ${p.stock}` : "Hết hàng"}
                      </span>
                    </div>
                    <div className="card-footer d-flex justify-content-between">
                      <button className="btn btn-sm btn-outline-primary">
                        Sửa
                      </button>
                      <button className="btn btn-sm btn-outline-danger">
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "orders" && (
        <div className="orders-tab">
          {loadingOrders ? (
            <p>Đang tải đơn hàng...</p>
          ) : orders.length === 0 ? (
            <p>Chưa có đơn hàng</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Khách</th>
                    <th>Ngày</th>
                    <th>Trạng thái</th>
                    <th>Tổng</th>
                    <th>Chi tiết</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      <td>
                        <div>{o.username || `User ${o.user_id}`}</div>
                        <small className="text-muted">UID: {o.user_id}</small>
                      </td>
                      <td>{new Date(o.created_at).toLocaleString()}</td>
                      <td>
                        <span className={`badge ${statusBadge(o.status)}`}>
                          {o.status.toUpperCase()}
                        </span>
                      </td>
                      <td>{Number(o.total_price).toLocaleString()} đ</td>
                      <td>
                        <details>
                          <summary
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                          >
                            Xem ({o.items?.length || 0})
                          </summary>
                          <div className="mt-2">
                            {o.items && o.items.length > 0 ? (
                              <ul className="list-unstyled">
                                {o.items.map((it) => (
                                  <li
                                    key={it.id}
                                    className="d-flex align-items-center mb-2"
                                  >
                                    <img
                                      src={it.image || "/placeholder.png"}
                                      alt={it.name}
                                      className="rounded"
                                      style={{
                                        width: 60,
                                        height: 60,
                                        objectFit: "cover",
                                      }}
                                    />
                                    <div className="ms-3">
                                      <div>
                                        <strong>{it.name}</strong>
                                      </div>
                                      <div className="small text-muted">
                                        SL: {it.quantity} ×{" "}
                                        {Number(it.price).toLocaleString()} đ
                                      </div>
                                      <div className="small">
                                        Subtotal:{" "}
                                        {Number(it.subtotal).toLocaleString()} đ
                                      </div>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <div>Không có sản phẩm</div>
                            )}
                          </div>
                        </details>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
