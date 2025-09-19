import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Sửa lại chỉ import BrowserRouter duy nhất
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import HomeProduct from './home-product.js';
import NavBar from './navbar.js';
import Footer from './footer.js';
import AboutUs from './aboutus.js';
import Contact from './contact.js';
import Login from './login.js';
import ShoppingCart from './shoppingcart.js';
import ProductDetails from './productdetails.js';
import ProductList from './product.js';
import Checkout from './checkout.js';
import AdminPage from './AdminPage.js';

function App() {
  return (
    <Router>
      <div>
        {/* Navbar sẽ hiển thị trên mọi trang */}
        <NavBar />
        {/* Định tuyến các trang */}
        <Routes>
          <Route path="/" element={<HomeProduct />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path='/shoppingcart' element={<ShoppingCart />} />
          <Route path='/cart' element={<ShoppingCart />} />
          <Route path='/category/:category' element={<ProductList />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>

        {/* Footer sẽ hiển thị trên mọi trang */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
