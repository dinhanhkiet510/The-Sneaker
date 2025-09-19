import React from "react";
import { Link } from 'react-router-dom';
import { useState } from "react";
import { useEffect } from "react";
import './homeproduct.css';
// Import images
import adidasBanner from './hinh1/Adidass-banner.jpg';
import nikeBanner from './hinh1/R (1).jpeg';
import pumaBanner from './hinh1/conver.png';
import banner from './hinh1/0eaf1c90166847.5e0fabd92cd9e.png';
import carouselImage1 from './hinh1/HOMEPAGE_D_LAUNCH_1213x600-1024x507.jpg';
import carouselImage2 from './hinh1/R.jpeg';
import carouselImage3 from './hinh1/07bbf07163c28df0f985389ce53633a8.jpg';
import sponsor1 from './hinh1/OIP (5).jpeg';
import sponsor2 from './hinh1/384464_1.jpeg';
import sponsor3 from './hinh1/eec0aa8d96b82d296baae31fde332e3b.jpeg';
import sponsor4 from './hinh1/OIP (6).jpeg';
import sponsor5 from './hinh1/OIP (7).jpeg';
import sponsor6 from './hinh1/0660034b065bfa6eaa0c96389aa5b31c.png';

export default function HomeProduct(){
    const [cartItems, setCartItems] = useState([]);
    const adidasProductMain = [
      { id: 1, name: "Adidas Ultraboost White", price: 2890000, img: "hinh1/giay-adidas-ultraboost-19-triple-white-g54008.jpg" },
      { id: 2, name: "Adidas Superstar", price: 3690000, img: "hinh1/adidas-superstar-white-black-c77124-1.png" },
      { id: 3, name: "Adidas StanSmith", price: 1899000, img: "hinh1/giay-adidas-stan-smith-j-white-dark-blue-h68621.jpg" },
      { id: 4, name: "Adidas SambaOG", price: 1399000, img: "hinh1/Giay-adidas-Samba-OG-Black-White-Collegiate-Green-IH4882.jpg" },
    ];

    const nikeProductMain = [
      { id: 5, name: "Nike Dunk Low Panda", price: 2190000, img: "hinh1/Giay-Nike-Dunk-Low-By-You-Panda-Custom-DO7413-991.jpg" },
      { id: 6, name: "Nike Airforce 1 Low Gucci", price: 3500000, img: "hinh1/Giay-Nike-Air-Force-1-Low-Unlocked-By-You-Custom-Gucci-DO7417-991.jpg" },
      { id: 7, name: "Nike Blazer 77 Vintage", price: 1609000, img: "hinh1/nike-blazer-low-77-vintage-white-black-da6364-101.png" },
      { id: 8, name: "Nike Kyrie Low 5", price: 2399000, img: "hinh1/giay-nike-kyrie-low-5-community-dv2530-900.png" }
    ];
  
    const pumaProductMain = [
      { id: 9, name: "Puma Suede Classic", price: 2190000, img: "hinh1/11.jpg" },
      { id: 10, name: "Puma Mule Ribbon White", price: 1600000, img: "hinh1/puma-mule-ribbon-white-black-382331-03.jpg" },
      { id: 11, name: "Puma GS Black Fives", price: 1800000, img: "hinh1/12.png" },
      { id: 12, name: "Puma Mr Doodle", price: 2399000, img: "hinh1/13.jpg" }
    ];

    const mlbProductMain = [
      { id: 13, name: "MLB Playball Mule Mono", price: 2000000, img: "hinh1/mlb-playball-mule-mono-ny-32shsm111-50l-1.jpg" },
      { id: 14, name: "MLB Denim New York", price: 2600000, img: "hinh1/22.jpg" },
      { id: 15, name: "MLB Big Ball Chunky", price: 3800000, img: "hinh1/23.jpg" },
      { id: 16, name: "MLB Chunky Liner Low", price: 2699000, img: "hinh1/24.png" }
  ];
   // Load giỏ hàng từ localStorage khi component được render
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
}, []);


 // Hàm xử lý thêm sản phẩm vào giỏ hàng
 const handleAddToCart = (product) => {
  const newCartItems = [...cartItems, { ...product, quantity: 1 }];
  alert("Đã thêm vào giỏ hàng !!")
  setCartItems(newCartItems);

  // Lưu giỏ hàng vào localStorage
  localStorage.setItem("cart", JSON.stringify(newCartItems));
};

  
    return (
      <>
      <div className="row">
        <div className="row">
              <div id="carouselBanner" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-indicators">
                  <button
                      type="button"
                      data-bs-target="#carouselBanner"
                      data-bs-slide-to="0"
                      className="active"
                      aria-current="true"
                      aria-label="Slide 1"
                  ></button>
                  <button
                      type="button"
                      data-bs-target="#carouselBanner"
                      data-bs-slide-to="1"
                      aria-label="Slide 2"
                  ></button>
                  <button
                      type="button"
                      data-bs-target="#carouselBanner"
                      data-bs-slide-to="2"
                      aria-label="Slide 3"
                  ></button>
                  </div>
                  <div className="carousel-inner">
                      <div className="carousel-item active">
                          <img
                          src={adidasBanner}
                          className="d-block w-100"
                          alt="Banner 1"
                          />
                          <div className="carousel-caption d-none d-md-block">
                          <h5>ADIDAS</h5>
                          </div>
                      </div>
                      <div className="carousel-item">
                          <img
                          src={nikeBanner}
                          className="d-block w-100"
                          alt="Banner 2"
                          />
                          <div className="carousel-caption d-none d-md-block">
                          <h5>NIKE</h5>
                          </div>
                      </div>
                      <div className="carousel-item">
                          <img
                          src={pumaBanner}
                          className="d-block w-100"
                          alt="Banner 3"
                          />
                          <div className="carousel-caption d-none d-md-block">
                          <h5>PUMA</h5>
                          </div>
                      </div>
                  </div>
                  <button
                      className="carousel-control-prev"
                      type="button"
                      data-bs-target="#carouselBanner"
                      data-bs-slide="prev"
                      >
                      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                      <span className="visually-hidden">Previous</span>
                  </button>
                  <button
                      className="carousel-control-next"
                      type="button"
                      data-bs-target="#carouselBanner"
                      data-bs-slide="next"
                      >
                      <span className="carousel-control-next-icon" aria-hidden="true"></span>
                      <span className="visually-hidden">Next</span>
                  </button>
              </div>
          </div>
        <div className="row" style={{ textAlign: "center"}}>
                <h4  style={{marginTop: "30px",marginLeft: "20px",color: "#FFA500"}}>TRANG CHỦ</h4>
        </div>
        <hr/>
        <div className="row bg-blanchedalmond align-items-center" style={{backgroundColor: "#FFFFFF"}}>
            <div className="col-lg-4 col-md-6 col-12 mb-4 mb-md-0">
              <img
                src={banner}
                className="img-fluid"
                alt="..."
                style={{ marginLeft: "20px" }}
              />
            </div>
            <div className="col-lg-8 col-md-6 col-12">
              <h5 className="text-center my-5 px-3" style={{lineHeight: "1.6"}}>
                Everything we do is rooted in sport. Sport plays an increasingly
                important role in more and more people's lives, on and off the field of
                play. It is central to every culture and society, and is core to our
                health and happiness.
              </h5>
            </div>
        </div>
          <div className="row" style={{ textAlign: "center" }}>
              <h4
                style={{
                  marginTop: "30px",
                  marginBottom: "30px",
                  marginLeft: "20px",
                  color: "#FFA500",
                  }}>
                SẢN PHẨM NỔI BẬT
              </h4>
          </div>
          <hr />
          <h4 style={{ marginLeft: "20px", marginBottom: "20px", color: "#FFA500", textAlign: "center" }}>ADIDAS</h4>
            <div className="row">
                {adidasProductMain.map((product) => (
                    <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 g-4">
                        <div className="card h-100">
                            <img
                                src={`/${product.img}`}
                                className="card-img-top"
                                alt={product.name}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text">{product.price.toLocaleString()} VNĐ</p>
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
                ))}
            </div>
            <div className="row" style={{ textAlign: "right", marginTop: "30px", marginBottom: "20px" }}>
                <h5><Link to="/category/adidas"><a href="adidas.html" style={{ marginRight: "50px", color: "#FFA500" }}>XEM THÊM</a></Link></h5>
            </div>
            <hr />
            <h4 style={{ marginLeft: "20px", marginBottom: "20px", color: "#FFA500", textAlign: "center" }}>NIKE</h4>
            <div className="row">
                {nikeProductMain.map((product) => (
                    <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 g-4">
                        <div className="card h-100">
                            <img
                                src={`/${product.img}`}
                                className="card-img-top"
                                alt={product.name}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text">{product.price.toLocaleString()} VNĐ</p>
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
                ))}
            </div>
            <div className="row" style={{ textAlign: "right", marginTop: "30px", marginBottom: "20px" }}>
                <h5><Link to="/category/nike"><a style={{ marginRight: "50px", color: "#FFA500" }}>XEM THÊM</a></Link></h5>
            </div>
            <hr />
            <h4 style={{ marginLeft: "20px", marginBottom: "20px", color: "#FFA500", textAlign: "center" }}>PUMA</h4>
            <div className="row">
                {pumaProductMain.map((product) => (
                    <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 g-4">
                        <div className="card h-100">
                            <img
                                src={`/${product.img}`}
                                className="card-img-top"
                                alt={product.name}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text">{product.price.toLocaleString()} VNĐ</p>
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
                ))}
            </div>
            <div className="row" style={{ textAlign: "right", marginTop: "30px", marginBottom: "20px" }}>
                <h5><Link to="/category/puma"><a style={{ marginRight: "50px", color: "#FFA500" }}>XEM THÊM</a></Link></h5>
            </div>
            <hr />
            <h4 style={{ marginLeft: "20px", marginBottom: "20px", color: "#FFA500", textAlign: "center" }}>MLB</h4>
            <div className="row">
                {mlbProductMain.map((product) => (
                    <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 g-4">
                        <div className="card h-100">
                            <img
                                src={`/${product.img}`}
                                className="card-img-top"
                                alt={product.name}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text">{product.price.toLocaleString()} VNĐ</p>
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
                ))}
            </div>
            <div className="row" style={{ textAlign: "right", marginTop: "30px", marginBottom: "20px" }}>
                <h5><Link to="/category/mlb"><a style={{ marginRight: "50px", color: "#FFA500" }}>XEM THÊM</a></Link></h5>
            </div>
            <hr />
          <div className="row bg-white mb-4">
            <div className="col-lg-5 col-md-6 col-12 mb-3 mb-lg-0">
              <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img 
                      src={carouselImage1}
                      className="d-block w-100" 
                      alt="First slide" 
                    />
                  </div>
                  <div className="carousel-item">
                    <img 
                      src={carouselImage2}
                      className="d-block w-100" 
                      alt="Second slide" 
                    />
                  </div>
                  <div className="carousel-item">
                    <img 
                      src={carouselImage3}
                      className="d-block w-100" 
                      alt="Third slide" 
                    />
                  </div>
                </div>
                <button 
                  className="carousel-control-prev" 
                  type="button" 
                  data-bs-target="#carouselExampleAutoplaying" 
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button 
                  className="carousel-control-next" 
                  type="button" 
                  data-bs-target="#carouselExampleAutoplaying" 
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
            <div className="col-lg-7 col-md-6 col-12 d-flex flex-column justify-content-center">
              <h4 className="text-center text-warning mb-3">What New ?!</h4>
              <h5 className="text-center">We always bring new things to the product and the stories behind it</h5>
            </div>
          </div>
          <hr/>
          <div className="container mt-5 bg-white">
            <h2 className="text-center mb-4" style={{ color: "#FFA500"}}>Những Nhãn Hàng Tài Trợ</h2>
            <hr/>
            <div className="row text-center">
              <div className="col-4 col-md-2 mb-4">
                <img 
                  src={sponsor1} 
                  alt="Sponsor 1" 
                  className="img-fluid sponsor-logo"/>
              </div>
              <div className="col-4 col-md-2 mb-4">
                <img 
                  src={sponsor2} 
                  alt="Sponsor 2" 
                  className="img-fluid sponsor-logo"/>
              </div>
              <div className="col-4 col-md-2 mb-4">
                <img 
                  src={sponsor3} 
                  alt="Sponsor 3" 
                  className="img-fluid sponsor-logo"/>
              </div>
              <div className="col-4 col-md-2 mb-4">
                <img 
                  src={sponsor4} 
                  alt="Sponsor 4" 
                  className="img-fluid sponsor-logo"/>
              </div>
              <div className="col-4 col-md-2 mb-4">
                <img 
                  src={sponsor5} 
                  alt="Sponsor 5" 
                  className="img-fluid sponsor-logo"/>
              </div>
              <div className="col-4 col-md-2 mb-4">
                <img 
                  src={sponsor6} 
                  alt="Sponsor 6" 
                  className="img-fluid sponsor-logo"/>
              </div>
            </div>
          </div>
          <hr style={{marginTop: "10px"}}/>
          <div className="container mt-1 bg-white">
            <h2 className="text-center mb-4" style={{ color: "#FFA500"}}>Our Channel</h2>
            <hr/>
            <div className="container mt-5 bg-white">
              <div className="row text-center ">
                <div className="col-md-3">
                  <iframe
                    width="100%"
                    height="315"
                    src="https://www.youtube.com/embed/LJ7l-IXRx-8"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Video 1"></iframe>
                </div>
                <div className="col-md-3">
                  <iframe
                    width="100%"
                    height="315"
                    src="https://www.youtube.com/embed/lky2P_aw6nc"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Video 2"></iframe>
                </div>
                <div className="col-md-3">
                  <iframe
                    width="100%"
                    height="315"
                    src="https://www.youtube.com/embed/zZMRdKKU5ho"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Video 3"></iframe>
                </div>
                <div className="col-md-3">
                  <iframe
                    width="100%"
                    height="315"
                    src="https://www.youtube.com/embed/OxQkwdC9Aso"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Video 4"></iframe>
                </div>
              </div>
            </div>
          </div>
          <hr style={{marginTop :"10px"}}/>
        </div>
        </>
    );
  }
