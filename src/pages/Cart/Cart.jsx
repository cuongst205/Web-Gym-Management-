import { Link } from 'react-router-dom'
import './Cart.css'

const Cart = () => {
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
            <tr>
              <td className="product-col">
                <button className="remove-item">×</button>
                <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=50&h=50" alt="product" />
                <span>Tạ Tay Dumbell 10 KG</span>
              </td>
              <td>300.000đ</td>
              <td>
                <div className="qty-control">
                  <span>02</span>
                  <div className="qty-btns">
                    <button>↑</button>
                    <button>↓</button>
                  </div>
                </div>
              </td>
              <td>600.000đ</td>
            </tr>
            <tr>
              <td className="product-col">
                <button className="remove-item">×</button>
                <img src="https://www.thethaodaiviet.vn/images/upload/Image/day-thung-tap-the-luc-38mm-dai-12m-1484366598232.jpg" alt="product" />
                <span>Dây thừng tập thể lực</span>
              </td>
              <td>450.000đ</td>
              <td>
                <div className="qty-control">
                  <span>01</span>
                  <div className="qty-btns">
                    <button>↑</button>
                    <button>↓</button>
                  </div>
                </div>
              </td>
              <td>450.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="cart-actions">
        <button className="btn btn-outline">Return To Shop</button>
        <button className="btn btn-outline">Update Cart</button>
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
          <Link to="/checkout" className="btn btn-primary checkout-btn">Procees to checkout</Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
