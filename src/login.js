import React, { useState } from "react";
import axios from "axios";
import "./login.css";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setRegisterSuccess("");

    if (!username || !password) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    const endpoint = isLogin ? "login" : "register";

    try {
      const response = await axios.post(
        `http://localhost:5001/${endpoint}`,
        { username, password }
      );
      const data = response.data;

      if (isLogin) {
        if (data.success) {
          localStorage.setItem(
            "user",
            JSON.stringify({ ...data.user, role: data.role })
          );

          alert(
            `${
              data.role === "admin" ? "Đăng nhập Admin" : "Đăng nhập"
            } thành công!`
          );

          window.location.href = data.role === "admin" ? "/admin" : "/";
        } else {
          setError(data.message || "Đăng nhập thất bại");
        }
      } else {
        if (data.success) {
          setRegisterSuccess("Đăng ký thành công! Vui lòng đăng nhập.");
          setTimeout(() => {
            setIsLogin(true);
          }, 2000);
        } else {
          setError(data.message || "Đăng ký thất bại");
        }
      }
    } catch (err) {
      console.error("Lỗi API:", err);
      setError("Không thể kết nối tới server");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        {isLogin ? (
          <form className="login-form" onSubmit={handleSubmit}>
            <h1 className="form-heading">Đăng nhập</h1>
            <div className="form-group">
              <i className="far fa-user"></i>
              <input
                type="text"
                className="form-input"
                placeholder="Tên đăng nhập"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="form-group">
              <i className="fas fa-key"></i>
              <input
                type={passwordVisible ? "text" : "password"}
                className="form-input"
                placeholder="Mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="toggle-eye"
                onClick={() => setPasswordVisible(!passwordVisible)}
              >
                {passwordVisible ? "👁️" : "👁️‍🗨️"}
              </span>
            </div>
            <button type="submit" className="form-submit">
              Đăng nhập
            </button>
            {error && <p className="error-message">{error}</p>}
          </form>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>
            <h1 className="form-heading">Đăng ký</h1>
            <div className="form-group">
              <i className="far fa-user"></i>
              <input
                type="text"
                className="form-input"
                placeholder="Tên đăng nhập"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="form-group">
              <i className="fas fa-key"></i>
              <input
                type={passwordVisible ? "text" : "password"}
                className="form-input"
                placeholder="Mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="toggle-eye"
                onClick={() => setPasswordVisible(!passwordVisible)}
              >
                {passwordVisible ? "👁️" : "👁️‍🗨️"}
              </span>
            </div>
            <button type="submit" className="form-submit">
              Đăng ký
            </button>
            {registerSuccess && (
              <p className="success-message">{registerSuccess}</p>
            )}
            {error && <p className="error-message">{error}</p>}
          </form>
        )}

        <div className="toggle-forms">
          {isLogin ? (
            <p>
              Chưa có tài khoản?{" "}
              <a
                href="#"
                onClick={() => {
                  setIsLogin(false);
                  setError("");
                }}
              >
                Đăng ký
              </a>
            </p>
          ) : (
            <p>
              Đã có tài khoản?{" "}
              <a
                href="#"
                onClick={() => {
                  setIsLogin(true);
                  setError("");
                }}
              >
                Đăng nhập
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
