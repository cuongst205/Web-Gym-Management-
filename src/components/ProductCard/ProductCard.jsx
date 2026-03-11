import { Eye, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import './ProductCard.css'

const ProductCard = ({ id, name, price, oldPrice, image, discount }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        {discount && <span className="discount-badge">-{discount}%</span>}
        <img src={image} alt={name} className="product-image" />
        
        <div className="product-actions">
          <button className="action-btn"><Eye size={20} /></button>
        </div>
        
        <button className="add-to-cart-btn">
          <ShoppingCart size={20} />
          <span>Add To Cart</span>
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
