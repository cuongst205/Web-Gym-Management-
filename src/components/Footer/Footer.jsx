import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>GYM SHOP</h3>
          <p>Subscribe</p>
          <p>Get 10% off your first order</p>
          <div className="subscribe-input">
            <input type="email" placeholder="Enter your email" />
            <button>&rarr;</button>
          </div>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <p>111 Nguyễn Trãi, Thanh Xuân, Hà Nội</p>
          <p>Gymshop@gmail.com</p>
          <p>+84 987 654 321</p>
        </div>

        <div className="footer-section">
          <h3>Account</h3>
          <p>My Account</p>
          <p>Login / Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        <div className="footer-section">
          <h3>Quick Link</h3>
          <p>Privacy Policy</p>
          <p>Terms Of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; Copyright GYM SHOP 2026. All right reserved</p>
      </div>
    </footer>
  )
}

export default Footer
