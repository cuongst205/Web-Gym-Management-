import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import './ProductDetails.css'

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="product-details-container container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        Account / Exercise / <span>Tạ Tay / Tạ Dumbell 10 KG</span>
      </div>

      <div className="product-details-content">
        {/* Images */}
        <div className="product-gallery">
          <div className="side-images">
            <div className="side-img-box"><img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=150&h=150" alt="side1" /></div>
            <div className="side-img-box"><img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=150&h=150" alt="side2" /></div>
            <div className="side-img-box"><img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=150&h=150" alt="side3" /></div>
          </div>
          <div className="main-image">
             <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=600&h=600" alt="Tạ Tay" />
          </div>
        </div>

        {/* Info */}
        <div className="product-info-detail">
          <h2>Tạ Tay / Tạ Dumbell 10 KG</h2>
          <div className="rating">
            <span className="stars">★★★★☆</span>
            <span className="reviews">(150 Reviews)</span>
            <span className="stock-status">In Stock</span>
          </div>
          <div className="price">300.000đ</div>
          <p className="description">
            Tạ tay chất liệu cao cấp, bọc cao su chống trơn trượt. Phù hợp cho các bài tập tại nhà hoặc phòng gym.
          </p>
          
          <hr />

          <div className="options">
            <div className="colors">
              <span>Colours:</span>
              <div className="color-circle" style={{ backgroundColor: '#DB4444' }}></div>
              <div className="color-circle" style={{ backgroundColor: '#000000' }}></div>
            </div>
            
            <div className="selection">
              <span>Size/Weight:</span>
              <div className="weight-options">
                <button className="weight-btn active">10KG</button>
                <button className="weight-btn">20KG</button>
                <button className="weight-btn">30KG</button>
              </div>
            </div>
          </div>

          <div className="purchase-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={20} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="plus"><Plus size={20} /></button>
            </div>
            <button className="btn add-to-cart-btn-detail">Add To Cart</button>
            <Link to="/checkout" className="btn btn-primary buy-now">Buy Now</Link>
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
