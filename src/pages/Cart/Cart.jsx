import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import './Cart.css'

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalAmount } = useCart()
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()

  const formatPrice = (price) => {
    return Number(price).toLocaleString('vi-VN')
  }

  if (!isLoggedIn()) {
    return (
      <div className="cart-page container">
        <div className="breadcrumb">
          Home / <span>Cart</span>
        </div>
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h3>Bạn cần đăng nhập để xem giỏ hàng</h3>
          <Link to="/login" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
            Đăng nhập
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="cart-page container">
        <div className="breadcrumb">
          Home / <span>Cart</span>
        </div>
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h3>Giỏ hàng trống</h3>
          <p style={{ color: '#888', marginTop: '0.5rem' }}>Hãy thêm sản phẩm vào giỏ hàng của bạn!</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page container">
      <div className="breadcrumb">
        Home / <span>Cart</span>
      </div>

      <div className="cart-table-container">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.productId}>
                <td className="product-col">
                  <button className="remove-item" onClick={() => removeFromCart(item.productId)}>×</button>
                  <img src={item.thumbnail} alt={item.productName} />
                  <span>{item.productName}</span>
                </td>
                <td>{formatPrice(item.price)}đ</td>
                <td>
                  <div className="qty-control">
                    <span>{String(item.quantity).padStart(2, '0')}</span>
                    <div className="qty-btns">
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>↑</button>
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>↓</button>
                    </div>
                  </div>
                </td>
                <td>{formatPrice(item.price * item.quantity)}đ</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart-actions">
        <Link to="/" className="btn btn-outline">Return To Shop</Link>
      </div>

      <div className="cart-bottom">
        <div className="coupon-section">
          <input type="text" placeholder="Coupon Code" />
          <button className="btn btn-primary">Apply Coupon</button>
        </div>

        <div className="cart-total">
          <h3>Cart Total</h3>
          <div className="total-row">
            <span>Subtotal:</span>
            <span>{formatPrice(totalAmount)}đ</span>
          </div>
          <div className="total-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="total-row final">
            <span>Total:</span>
            <span>{formatPrice(totalAmount)}đ</span>
          </div>
          <Link to="/checkout" className="btn btn-primary checkout-btn">Procees to checkout</Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
