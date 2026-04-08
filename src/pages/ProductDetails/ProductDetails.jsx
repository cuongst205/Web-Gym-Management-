import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { fetchApi } from '../../api/apiClient'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import './ProductDetails.css'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { isLoggedIn } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchApi(`/products/${id}`)
        setProduct(data)
      } catch (err) {
        console.error('Lỗi tải sản phẩm:', err)
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [id])

  const formatPrice = (price) => {
    return Number(price).toLocaleString('vi-VN')
  }

  const handleAddToCart = () => {
    if (!isLoggedIn()) {
      navigate('/login')
      return
    }
    try {
      addToCart(product, quantity)
      setMessage('Đã thêm vào giỏ hàng!')
      setTimeout(() => setMessage(''), 2000)
    } catch (err) {
      if (err.message === 'LOGIN_REQUIRED') {
        navigate('/login')
      }
    }
  }

  const handleBuyNow = () => {
    if (!isLoggedIn()) {
      navigate('/login')
      return
    }
    try {
      addToCart(product, quantity)
      navigate('/checkout')
    } catch (err) {
      if (err.message === 'LOGIN_REQUIRED') {
        navigate('/login')
      }
    }
  }

  if (loading) {
    return <div className="container" style={{ padding: '4rem', textAlign: 'center', color: '#888' }}>Đang tải...</div>
  }

  if (!product) {
    return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Không tìm thấy sản phẩm</div>
  }

  return (
    <div className="product-details-container container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Trang chủ</Link> / {product.category?.categoryName || 'Sản phẩm'} / <span>{product.productName}</span>
      </div>

      <div className="product-details-content">
        {/* Images */}
        <div className="product-gallery">
          <div className="side-images">
            <div className="side-img-box"><img src={product.thumbnail} alt={product.productName} /></div>
            <div className="side-img-box"><img src={product.thumbnail} alt={product.productName} /></div>
            <div className="side-img-box"><img src={product.thumbnail} alt={product.productName} /></div>
          </div>
          <div className="main-image">
             <img src={product.thumbnail} alt={product.productName} />
          </div>
        </div>

        {/* Info */}
        <div className="product-info-detail">
          <h2>{product.productName}</h2>
          <div className="rating">
            <span className="stars">★★★★☆</span>
            <span className="reviews">(150 Reviews)</span>
            <span className="stock-status">{product.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}</span>
          </div>
          <div className="price">{formatPrice(product.price)}đ</div>
          <p className="description">
            {product.description || 'Sản phẩm chất lượng cao, phù hợp cho các bài tập tại nhà hoặc phòng gym.'}
          </p>
          
          <hr />

          {message && (
            <p style={{ color: '#4CAF50', fontWeight: 'bold', fontSize: '0.9rem' }}>{message}</p>
          )}

          <div className="purchase-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={20} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))} className="plus"><Plus size={20} /></button>
            </div>
            <button className="btn add-to-cart-btn-detail" onClick={handleAddToCart}>Add To Cart</button>
            <button className="btn btn-primary buy-now" onClick={handleBuyNow}>Buy Now</button>
          </div>

          <div className="delivery-info">
            <div className="delivery-item">
              <div className="icon">🚚</div>
              <div>
                <h4>Free Delivery</h4>
                <p>Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="delivery-item">
              <div className="icon">🔄</div>
              <div>
                <h4>Return Delivery</h4>
                <p>Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
