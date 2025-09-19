import React from "react";
import "./footer.css"
import { Link } from "react-router-dom";
import img1 from './hinh1/OIP (1).jpeg';
import img2 from './hinh1/fc0e73b62c1a82f2f8da18f0d96c17e8.jpg';
import img3 from './hinh1/OIP (2).jpeg';
import img4 from './hinh1/png-transparent-tiktok-icon-white-hd-logo-thumbnail.png';


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Mục Đích</h3>
          <p>
            We are a company that values creativity and innovation. Our goal is
            to provide the best services to our clients.
          </p>
        </div>

        <div className="footer-section">
          <h3>Thông Tin</h3>
          <ul>
            <li><Link to="/">Trang Chủ</Link></li>
            <li><Link to="/aboutus">Về Chúng Tôi</Link></li>
            <li><Link to="/login">Đăng Nhập</Link></li>
            <li><Link to="/contact">Liên Hệ</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Liên Hệ</h3>
          <ul>
            <li>Email: dinhanhkiet510@gmail.com</li>
            <li>Phone: 0973154127</li>
            <li>Address: 6 Bùi Thị Xuân Phường 2 Quận Tân Bình</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Theo Dõi</h3>
          <ul className="social-media">
            <li>
              <a href="https://www.facebook.com/profile.php?id=100037915988980">
                <img src={img1} alt="Facebook" />
              </a>
            </li>
            <li>
              <a href="#">
                <img src={img2} alt="Twitter" />
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/dakiet17/?hl=en">
                <img src={img3} alt="Instagram" />
              </a>
            </li>
            <li>
              <a href="#">
                <img
                  src={img4}
                  alt="Tiktok"/>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p>© 2024 THE SNEAKER - All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
