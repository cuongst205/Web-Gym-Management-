import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { fetchApi } from '../../api/apiClient'
import './Checkout.css'

const Checkout = () => {
  const { items, totalAmount, clearCart } = useCart()
  const { user, isLoggedIn } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: user?.username || '',
    address: '',
    phone: '',
    email: user?.email || '',
  })
  const [payment, setPayment] = useState('cod')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const formatPrice = (price) => {
    return Number(price).toLocaleString('vi-VN')
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setError('')

    if (!isLoggedIn()) {
      navigate('/login')
      return
    }

    if (!formData.fullName || !formData.address || !formData.phone || !formData.email) {
      setError('Vui lòng nhập đầy đủ thông tin nhận hàng.')
      return
    }

    if (items.length === 0) {
      setError('Giỏ hàng trống. Vui lòng thêm sản phẩm.')
      return
    }

    setLoading(true)
    try {
      const orderRequest = {
        userId: user.userId,
        items: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      }

      await fetchApi('/orders', {
        method: 'POST',
        body: JSON.stringify(orderRequest),
      })

      clearCart()
      alert('🎉 Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại GYM SHOP.')
      navigate('/')
    } catch (err) {
      setError(err.message || 'Đặt hàng thất bại. Vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  if (!isLoggedIn()) {
    return (
      <div className="checkout-page container" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h3>Bạn cần đăng nhập để đặt hàng</h3>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
          Đăng nhập
        </Link>
      </div>
    )
  }

  return (
    <div className="checkout-page container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Trang chủ</Link> / <Link to="/cart">Giỏ hàng</Link> / <span className="active">CheckOut</span>
      </div>

      <h2 className="checkout-title">Thông Tin Nhận Hàng</h2>

      <div className="checkout-layout">
        {/* Left — Billing Form */}
        <div className="billing-form">
          <form onSubmit={handlePlaceOrder}>
            <div className="form-group">
              <label>Họ và tên<span>*</span></label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Địa chỉ<span>*</span></label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone Number<span>*</span></label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address<span>*</span></label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
          </form>
        </div>

        {/* Right — Order Summary */}
        <div className="order-summary">
          {/* Products */}
          <div className="order-items">
            {items.map(item => (
              <div className="order-item" key={item.productId}>
                <img src={item.thumbnail} alt={item.productName} />
                <span className="item-name">{item.productName} x{item.quantity}</span>
                <span className="item-price">{formatPrice(item.price * item.quantity)}đ</span>
              </div>
            ))}
          </div>

          {items.length === 0 && (
            <p style={{ color: '#888', textAlign: 'center', padding: '1rem' }}>Giỏ hàng trống</p>
          )}

          {/* Totals */}
          <div className="order-totals">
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
          </div>

          {/* Payment Method */}
          <div className="payment-methods">
            <label className="payment-option">
              <input type="radio" name="payment" value="bank" checked={payment === 'bank'} onChange={e => setPayment(e.target.value)} />
              <span>Bank</span>
              <div className="card-icons">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/200px-MasterCard_Logo.svg.png" alt="MC" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" />
              </div>
            </label>
            <label className="payment-option">
              <input type="radio" name="payment" value="cod" checked={payment === 'cod'} onChange={e => setPayment(e.target.value)} />
              <span>Cash on delivery</span>
            </label>
          </div>

          {error && <p style={{ color: '#DB4444', fontSize: '0.875rem', marginTop: '0.5rem' }}>{error}</p>}

          {/* Coupon */}
          <div className="checkout-coupon">
            <input type="text" placeholder="Coupon Code" />
            <button className="btn btn-primary">Apply Coupon</button>
          </div>

          {/* Place Order */}
          <button className="btn btn-primary place-order-btn" onClick={handlePlaceOrder} disabled={loading || items.length === 0}>
            {loading ? 'Đang đặt hàng...' : 'Đặt Hàng'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Checkout
