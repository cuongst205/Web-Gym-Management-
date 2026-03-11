import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import './Home.css'

const CATEGORIES = [
  'Ghế Massage',
  'Máy Chạy Bộ',
  'Xe Đạp Thể Lực',
  'Dàn tạ đa năng',
  'Tạ Đơn',
  'Máy Massage',
  'Máy Đo Huyết Áp',
  'Sản Phẩm Khác',
]

const DUMMY_PRODUCTS = [
  { id: 1, name: 'Tạ Tay / Tạ Dumbell 10 KG', price: '300.000', oldPrice: '400.000', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=300&h=300', discount: 25 },
  { id: 2, name: 'Tạ Tay / Tạ Dumbell 20 KG', price: '600.000', image: 'https://st.meta.vn/img/thumb.ashx/498x500x95/Data/image/2016/10/20/ta-tay-Inox-XD-051-20kg-500.jpg' },
  { id: 3, name: 'Ghế tập tạ đa năng', price: '1.200.000', oldPrice: '1.500.000', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300&h=300', discount: 20 },
  { id: 4, name: 'Dây thừng tập thể lực', price: '450.000', image: 'https://www.thethaodaiviet.vn/images/upload/Image/day-thung-tap-the-luc-38mm-dai-12m-1484366598232.jpg' },
]

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section container">
        {/* Category Sidebar */}
        <div className="category-sidebar">
          {CATEGORIES.map(cat => (
            <Link
              key={cat}
              to={`/search?category=${encodeURIComponent(cat)}`}
              className="category-link"
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Hero Banner */}
        <div className="hero-banner">
          <div className="hero-text">
            <h2>Up to 10%<br />off Voucher</h2>
            <Link to="/search" className="shop-now-link">Shop Now →</Link>
          </div>
          <div className="hero-image">
            <div className="dummy-dumbbell"></div>
          </div>
          <div className="hero-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </section>

      <section className="explore-products container">
        <div className="section-title">
          <h2>Our Products</h2>
        </div>
        <h3 className="section-heading">Explore Our Products</h3>

        <div className="product-grid">
          {DUMMY_PRODUCTS.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
