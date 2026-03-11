import { Link } from 'react-router-dom'
import './Checkout.css'

const Checkout = () => {
  return (
    <div className="checkout-page container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        Account / My Account / Product / View Cart / <span className="active">CheckOut</span>
      </div>

      <h2 className="checkout-title">Thông Tin Nhận Hàng</h2>

      <div className="checkout-layout">
        {/* Left — Billing Form */}
        <div className="billing-form">
          <form>
            <div className="form-group">
              <label>Họ và tên<span>*</span></label>
              <input type="text" required />
            </div>
            <div className="form-group">
              <label>Địa chỉ<span>*</span></label>
              <input type="text" required />
            </div>
            <div className="form-group">
              <label>Phone Number<span>*</span></label>
              <input type="tel" required />
            </div>
            <div className="form-group">
              <label>Email Address<span>*</span></label>
              <input type="email" required />
            </div>
          </form>
        </div>

        {/* Right — Order Summary */}
        <div className="order-summary">
          {/* Products */}
          <div className="order-items">
            <div className="order-item">
              <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=40&h=40" alt="product" />
              <span className="item-name">Tạ Tay Dumbell 10 KG</span>
              <span className="item-price">600.000đ</span>
            </div>
            <div className="order-item">
              <img src="https://images.unsplash.com/photo-1598266663412-fbfb41a998bb?auto=format&fit=crop&q=80&w=40&h=40" alt="product" />
              <span className="item-name">Dây thừng tập thể lực</span>
              <span className="item-price">450.000đ</span>
            </div>
          </div>

          {/* Totals */}
          <div className="order-totals">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>1.050.000đ</span>
            </div>
            <div className="total-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="total-row final">
              <span>Total:</span>
              <span>1.050.000đ</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="payment-methods">
            <label className="payment-option">
              <input type="radio" name="payment" value="bank" />
              <span>Bank</span>
              <div className="card-icons">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/200px-MasterCard_Logo.svg.png" alt="MC" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" />
              </div>
            </label>
            <label className="payment-option">
              <input type="radio" name="payment" value="cod" defaultChecked />
              <span>Cash on delivery</span>
            </label>
          </div>

          {/* Coupon */}
          <div className="checkout-coupon">
            <input type="text" placeholder="Coupon Code" />
            <button className="btn btn-primary">Apply Coupon</button>
          </div>

          {/* Place Order */}
          <button className="btn btn-primary place-order-btn">Đặt Hàng</button>
        </div>
      </div>
    </div>
  )
}

export default Checkout
