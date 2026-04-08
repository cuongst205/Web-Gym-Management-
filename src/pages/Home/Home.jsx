import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import { fetchApi } from '../../api/apiClient'
import './Home.css'

const Home = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchApi('/products'),
          fetchApi('/categories'),
        ])
        setProducts(productsData)
        setCategories(categoriesData)
      } catch (err) {
        console.error('Lỗi tải dữ liệu:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const formatPrice = (price) => {
    return Number(price).toLocaleString('vi-VN')
  }

  return (
    <div className="home-page">
      <section className="hero-section container">
        {/* Category Sidebar */}
        <div className="category-sidebar">
          {categories.length > 0
            ? categories.map(cat => (
                <Link
                  key={cat.categoryId}
                  to={`/search?categoryId=${cat.categoryId}`}
                  className="category-link"
                >
                  {cat.categoryName}
                </Link>
              ))
            : ['Ghế Massage', 'Máy Chạy Bộ', 'Xe Đạp Thể Lực', 'Dàn tạ đa năng', 'Tạ Đơn', 'Máy Massage'].map(cat => (
                <Link
                  key={cat}
                  to={`/search?category=${encodeURIComponent(cat)}`}
                  className="category-link"
                >
                  {cat}
                </Link>
              ))
          }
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

        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Đang tải sản phẩm...</p>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <ProductCard
                key={product.productId}
                id={product.productId}
                name={product.productName}
                price={formatPrice(product.price)}
                image={product.thumbnail}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
