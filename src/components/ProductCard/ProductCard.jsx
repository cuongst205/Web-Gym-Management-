import { useState } from 'react'
import { Eye, ShoppingCart } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import './ProductCard.css'

const ProductCard = ({ id, name, price, oldPrice, image, discount, product }) => {
  const { addToCart } = useCart()
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!isLoggedIn()) {
      navigate('/login')
      return
    }

    if (!product) return

    try {
      addToCart(product, 1)
      setAdded(true)
      setTimeout(() => setAdded(false), 1500)
    } catch (err) {
      if (err.message === 'LOGIN_REQUIRED') {
        navigate('/login')
      }
    }
  }

  return (
    <div className="product-card">
      <div className="product-image-container">
        {discount && <span className="discount-badge">-{discount}%</span>}
        <img src={image} alt={name} className="product-image" />
        
        <div className="product-actions">
          <Link to={`/product/${id}`} className="action-btn"><Eye size={20} /></Link>
        </div>
        
        <button className={`add-to-cart-btn ${added ? 'added' : ''}`} onClick={handleAddToCart}>
          <ShoppingCart size={20} />
          <span>{added ? '✓ Đã thêm' : 'Add To Cart'}</span>
        </button>
      </div>

      <div className="product-info">
        <Link to={`/product/${id}`} className="product-name">{name}</Link>
        <div className="product-price">
          <span className="current-price">{price}đ</span>
          {oldPrice && <span className="old-price">{oldPrice}đ</span>}
        </div>
        <div className="product-rating">
          <span className="stars">★★★★★</span>
          <span className="reviews">(88)</span>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
