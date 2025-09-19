import express from "express";
import mysql from "mysql";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
const PORT = 5001;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// ================== Kết nối MySQL ==================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_qlsp",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Kết nối MySQL thất bại:", err);
    return;
  }
  console.log("✅ Kết nối MySQL thành công!");
});

// ================== API SẢN PHẨM ==================

// Lấy sản phẩm theo category
app.get("/products/category", (req, res) => {
  const category = req.query.category;
  if (!category) {
    return res.status(400).json({ error: "Category is required" });
  }
  const sql = "SELECT * FROM product WHERE category = ?";
  db.query(sql, [category], (err, results) => {
    if (err) {
      console.error("Lỗi DB:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ products: results });
  });
});

// Lấy tất cả sản phẩm
app.get("/products", (req, res) => {
  db.query("SELECT * FROM product", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json(results);
  });
});

// Tìm kiếm sản phẩm theo tên
app.get("/products/search", (req, res) => {
  const keyword = req.query.q;
  if (!keyword) {
    return res.status(400).json({ error: "Keyword is required" });
  }
  const sql = "SELECT * FROM product WHERE name LIKE ?";
  db.query(sql, [`%${keyword}%`], (err, results) => {
    if (err) {
      console.error("Lỗi DB:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ products: results });
  });
});

// ================== API USER ==================

// Đăng ký
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Thiếu username hoặc password" });
  }

  const checkUser = "SELECT * FROM users WHERE username = ?";
  db.query(checkUser, [username], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Lỗi DB" });

    if (results.length > 0) {
      return res.status(400).json({ success: false, message: "Tên đăng nhập đã tồn tại!" });
    }

    const insertUser = "INSERT INTO users (username, password) VALUES (?, ?)";
    db.query(insertUser, [username, password], (err) => {
      if (err) return res.status(500).json({ success: false, message: "Lỗi khi đăng ký" });

      res.json({ success: true, message: "Đăng ký thành công!" });
    });
  });
});

// Đăng nhập tổng hợp: user hoặc admin
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Thiếu username hoặc password" });
  }

  // Kiểm tra admin trước
  const sqlAdmin = "SELECT * FROM admin WHERE username = ? AND password = ?";
  db.query(sqlAdmin, [username, password], (err, adminResults) => {
    if (err) return res.status(500).json({ success: false, message: "Lỗi DB" });

    if (adminResults.length > 0) {
      // Nếu là admin
      return res.json({ success: true, role: "admin", message: "Đăng nhập Admin thành công", user: adminResults[0] });
    }

    // Nếu không phải admin thì kiểm tra users
    const sqlUser = "SELECT * FROM users WHERE username = ? AND password = ?";
    db.query(sqlUser, [username, password], (err, userResults) => {
      if (err) return res.status(500).json({ success: false, message: "Lỗi DB" });

      if (userResults.length === 0) {
        return res.status(401).json({ success: false, message: "Sai username hoặc password" });
      }

      res.json({ success: true, role: "user", message: "Đăng nhập thành công", user: userResults[0] });
    });
  });
});

// ================== API ĐẶT HÀNG ==================
app.post("/checkout", (req, res) => {
  const { user_id, items, total_price } = req.body;

  if (!user_id || !items || items.length === 0 || !total_price) {
    return res.status(400).json({ success: false, message: "Thiếu thông tin đơn hàng" });
  }

  // Bước 1: Insert vào bảng orders
  const insertOrder = "INSERT INTO orders (user_id, total_price, status, created_at) VALUES (?, ?, 'pending', NOW())";
  db.query(insertOrder, [user_id, total_price], (err, orderResult) => {
    if (err) {
      console.error("Lỗi tạo đơn hàng:", err);
      return res.status(500).json({ success: false, message: "Lỗi khi tạo đơn hàng" });
    }

    const orderId = orderResult.insertId; // ID của đơn vừa tạo

    // Bước 2: Insert vào bảng order_items
    const orderItemsData = items.map(item => [orderId, item.id, item.price, item.quantity]);
    const insertItems = "INSERT INTO order_items (order_id, product_id, price, quantity) VALUES ?";
    db.query(insertItems, [orderItemsData], (err2) => {
      if (err2) {
        console.error("Lỗi tạo chi tiết đơn hàng:", err2);
        return res.status(500).json({ success: false, message: "Lỗi khi tạo chi tiết đơn hàng" });
      }

      res.json({ success: true, message: "Đặt hàng thành công!", order_id: orderId });
    });
  });
});

// API lưu contact
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Thiếu thông tin bắt buộc" });
  }

  const sql = "INSERT INTO contact (name, email, message, created_at) VALUES (?, ?, ?, NOW())";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("Lỗi khi lưu contact:", err);
      return res.status(500).json({ success: false, message: "Lỗi server" });
    }

    res.json({ success: true, message: "Gửi liên hệ thành công!" });
  });
});


// ================== API ADMIN ==================

// Lấy danh sách sản phẩm
app.get("/admin/products", (req, res) => {
  const sql = `
    SELECT id, name, price, category, image
    FROM product
    ORDER BY id ASC
  `;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Lỗi DB:", err);
      return res.status(500).json({ success: false, message: "Lỗi server" });
    }
    res.json({ success: true, products: results });
  });
});

// Lấy danh sách orders kèm chi tiết
app.get("/admin/orders", (req, res) => {
  const sqlOrders = `
    SELECT o.id, o.user_id, o.total_price, o.status, o.created_at, u.username
    FROM orders o
    LEFT JOIN users u ON o.user_id = u.id
    ORDER BY o.created_at DESC
  `;
  db.query(sqlOrders, (err, orders) => {
    if (err) {
      console.error("Lỗi lấy orders:", err);
      return res.status(500).json({ success: false, message: "Lỗi server" });
    }

    if (orders.length === 0) return res.json({ success: true, orders: [] });

    // Lấy items cho từng order
    const sqlItems = `
      SELECT oi.id, oi.order_id, oi.product_id, p.name, oi.price, oi.quantity, (oi.price * oi.quantity) AS subtotal, p.image
      FROM order_items oi
      LEFT JOIN product p ON oi.product_id = p.id
    `;
    db.query(sqlItems, (err, items) => {
      if (err) {
        console.error("Lỗi lấy order items:", err);
        return res.status(500).json({ success: false, message: "Lỗi server" });
      }

      // Gộp items vào từng order
      orders.forEach((order) => {
        order.items = items.filter((it) => it.order_id === order.id);
      });

      res.json({ success: true, orders });
    });
  });
});

// =========================================

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});
