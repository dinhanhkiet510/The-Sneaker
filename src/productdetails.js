import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './productdetails.css';
import { Link } from 'react-router-dom';

export default function ProductDetails() {
  const { productId } = useParams();  // Lấy id sản phẩm từ URL
  const [product, setProduct] = useState(null);

  const adidasProductMain = [
    { id: 1, name: "Adidas Ultraboost White", price: 2890000, img: "hinh1/giay-adidas-ultraboost-19-triple-white-g54008.jpg" },
    { id: 2, name: "Adidas Superstar", price: 3690000, img: "hinh1/adidas-superstar-white-black-c77124-1.png" },
    { id: 3, name: "Adidas StanSmith", price: 1899000, img: "hinh1/giay-adidas-stan-smith-j-white-dark-blue-h68621.jpg" },
    { id: 4, name: "Adidas SambaOG", price: 1399000, img: "hinh1/Giay-adidas-Samba-OG-Black-White-Collegiate-Green-IH4882.jpg" },
    { id: 5, name: "Adidas Yeezy Boost 350", price: 7890000, img: "hinh1/giayadidasyeezy.jpg" },
    { id: 6, name: "Adidas NMD R1", price: 4290000, img: "hinh1/giayadidasnmd.jpg" },
    { id: 7, name: "Adidas Forest Grove", price: 2290000, img: "hinh1/EE8967_2.jpg" },
    { id: 8, name: "Adidas X PLR", price: 3290000, img: "hinh1/giay-adidas-originals-x_plr-white-gx3008.jpg" },
    { id: 9, name: "Adidas Continental 80", price: 2590000, img: "hinh1/giayadidascontimental.jpg" },
    { id: 10, name: "Adidas OZWEEGO", price: 4590000, img: "hinh1/337651.jpg" },
    { id: 11, name: "Adidas X9000L4", price: 3790000, img: "hinh1/x9000l4.jpg" },
    { id: 12, name: "Adidas Predator Freak", price: 4990000, img: "hinh1/adidas-predator-freak-3-tf-demonscale-fy0616.jpg" },
    { id: 13, name: "Adidas Dame 7", price: 3490000, img: "hinh1/dame7.jpg" },
    { id: 14, name: "Adidas Supercourt", price: 3290000, img: "hinh1/original.jpg" },
    { id: 15, name: "Adidas Duramo", price: 2190000, img: "hinh1/giay-adidas-duramo-black-and-blue-gw8347.jpg" },
    { id: 16, name: "Adidas EQT", price: 3790000, img: "hinh1/th.jpeg" }
  ];

  const nikeProductMain = [
    { id: 17, name: "Nike Dunk Low Panda", price: 2190000, img: "hinh1/Giay-Nike-Dunk-Low-By-You-Panda-Custom-DO7413-991.jpg" },
    { id: 18, name: "Nike Airforce 1 Low Gucci", price: 3500000, img: "hinh1/Giay-Nike-Air-Force-1-Low-Unlocked-By-You-Custom-Gucci-DO7417-991.jpg" },
    { id: 19, name: "Nike Blazer 77 Vintage", price: 1609000, img: "hinh1/nike-blazer-low-77-vintage-white-black-da6364-101.png" },
    { id: 20, name: "Nike Kyrie Low 5", price: 2399000, img: "hinh1/giay-nike-kyrie-low-5-community-dv2530-900.png" },
    { id: 21, name: "Nike Jordan 1 Low UNC", price: 3799000, img: "hinh1/jordan-1-low-unc.jpg" },
    { id: 22, name: "Nike Air Zoom Pegasus 39", price: 2590000, img: "hinh1/1.jpg" },
    { id: 23, name: "Nike React Infinity Run 3", price: 3200000, img: "hinh1/2.jpg" },
    { id: 24, name: "Nike Air Max 90 White Black", price: 3100000, img: "hinh1/3.jpg" },
    { id: 25, name: "Nike Cortez White Black", price: 1850000, img: "hinh1/4.png" },
    { id: 26, name: "Nike Air Max 270 Black White", price: 4200000, img: "hinh1/5.jpg" },
    { id: 27, name: "Nike Metcon 8", price: 3150000, img: "hinh1/6.jpeg" },
    { id: 28, name: "Nike Zoom Fly 4", price: 4500000, img: "hinh1/7.jpg" },
    { id: 29, name: "Nike Dunk Low Retro Black White", price: 3200000, img: "hinh1/Nike-Dunk-Low-Retro-Black_White_Black.jpg" },
    { id: 30, name: "Nike Air Huarache Triple Black", price: 2950000, img: "hinh1/8.jpeg" },
    { id: 31, name: "Nike ZoomX Vaporfly NEXT%", price: 6500000, img: "hinh1/9.jpg" },
    { id: 32, name: "Nike Free RN 5.0 Black White", price: 2450000, img: "hinh1/10.jpg" }
  ];

  const pumaProductMain = [
    { id: 33, name: "Puma Suede Classic", price: 2190000, img: "hinh1/11.jpg" },
    { id: 34, name: "Puma Mule Ribbon White", price: 1600000, img: "hinh1/puma-mule-ribbon-white-black-382331-03.jpg" },
    { id: 35, name: "Puma GS Black Fives", price: 1800000, img: "hinh1/12.png" },
    { id: 36, name: "Puma Mr Doodle", price: 2399000, img: "hinh1/13.jpg" },
    { id: 37, name: "Puma RS-X Reinvention", price: 2850000, img: "hinh1/puma-rs-x-reinvention-blast-369579-11.jpg" },
    { id: 38, name: "Puma Future Rider Play On", price: 2200000, img: "hinh1/rsz_1screen_shot_2020-08-21_at_92107_pm.png" },
    { id: 39, name: "Puma Cali Star", price: 2100000, img: "hinh1/14.png" },
    { id: 40, name: "Puma Ralph Sampson Lo", price: 2450000, img: "hinh1/15.jpg" },
    { id: 41, name: "Puma Thunder Spectra", price: 3100000, img: "hinh1/16.jpg" },
    { id: 42, name: "Puma Mirage Mox", price: 2750000, img: "hinh1/17.png" },
    { id: 43, name: "Puma Roma Classic", price: 1950000, img: "hinh1/giay-puma-roma-68-vintage-nam-tranh-xanh-01.jpg" },
    { id: 44, name: "Puma Slipstream Lo", price: 2350000, img: "hinh1/18.jpg" },
    { id: 45, name: "Puma Cell Alien OG", price: 2800000, img: "hinh1/19.jpeg" },
    { id: 46, name: "Puma RS-2K Internet Exploring", price: 2550000, img: "hinh1/117576682_1.jpeg" },
    { id: 47, name: "Puma GV Special", price: 2300000, img: "hinh1/20.jpg" },
    { id: 48, name: "Puma RS-X Toys", price: 3000000, img: "hinh1/21.jpeg" }
  ];

  const mlbProductMain = [
    { id: 49, name: "MLB Playball Mule Mono", price: 2000000, img: "hinh1/mlb-playball-mule-mono-ny-32shsm111-50l-1.jpg" },
    { id: 50, name: "MLB Denim New York", price: 2600000, img: "hinh1/22.jpg" },
    { id: 51, name: "MLB Big Ball Chunky", price: 3800000, img: "hinh1/23.jpg" },
    { id: 52, name: "MLB Chunky Liner Low", price: 2699000, imag: "hinh1/24.png" },
    { id: 53, name: "MLB Monogram Mule", price: 2100000, img: "hinh1/25.png" },
    { id: 54, name: "MLB Playball Canvas", price: 2500000, img: "hinh1/26.jpg" },
    { id: 55, name: "MLB Chunky Light", price: 3200000, img: "hinh1/27.jpg" },
    { id: 56, name: "MLB Playball Mule Classic", price: 2150000, img: "hinh1/28.jpeg" },
    { id: 57, name: "MLB Chunky White", price: 3300000, img: "hinh1/29.jpg" },
    { id: 58, name: "MLB Playball Glitter", price: 2400000, img: "hinh1/250_3981_634x634___2021_12_30t140844_159.png" },
    { id: 59, name: "MLB Big Ball Chunky P", price: 3700000, img: "hinh1/30.jpg" },
    { id: 60, name: "MLB New York Slip On", price: 2300000, img: "hinh1/mlb-playball-black-slip-on.jpg" },
    { id: 61, name: "MLB Varsity Mule", price: 2500000, img: "hinh1/31.jpg" },
    { id: 62, name: "MLB Big Ball Chunky N", price: 3600000, img: "hinh1/32.jpeg" },
    { id: 63, name: "MLB Chunky Pop", price: 3400000, img: "hinh1/33.jpg" },
    { id: 64, name: "MLB Court Flow", price: 2900000, img: "hinh1/34.jpg" }
];

  // Lấy sản phẩm từ các mảng
  useEffect(() => {
    const allProducts = [...adidasProductMain, ...nikeProductMain, ...pumaProductMain, ...mlbProductMain];
    const foundProduct = allProducts.find(p => p.id === parseInt(productId));

    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [productId]);

  if (!product) {
    return <div>Loading...</div>;  // Hiển thị loading khi sản phẩm chưa được tải
  }

  return (
    <div className="product-details">
      <h1>{product.name}</h1>
      <img src={`${process.env.PUBLIC_URL}/${product.img}`} alt={product.name} />
      <p>{product.price.toLocaleString()} VNĐ</p>
      <p>{product.description || "Mô tả chi tiết sản phẩm không có."}</p>  {/* Mô tả chi tiết sản phẩm */}
      <Link to="/"><button className="btn">Quay lại</button></Link>
    </div>
  );
}
