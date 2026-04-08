import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, Search, LogOut, Package } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import './Header.css'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const navigate = useNavigate()
  const { user, isLoggedIn, logout } = useAuth()
  const { totalItems } = useCart()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  const handleLogout = () => {
    setShowDropdown(false)
    logout()
    navigate('/login')
  }

  return (
    <header className="header">
      {/* Top Banner */}
      <div className="top-banner">
        <div className="container banner-content">
          <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
          <a href="#" className="shop-now">ShopNow</a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav">
        <div className="container nav-content">
          <Link to="/" className="logo">
            <h2>GYM SHOP</h2>
          </Link>

          <nav className="nav-links">
            <Link to="/">Trang chủ</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about">About</Link>
            {!isLoggedIn() ? (
              <Link to="/signup">Sign Up</Link>
            ) : (
              <span className="nav-username">Xin chào, {user.username}</span>
            )}
          </nav>

          <div className="nav-actions">
            <form className="search-bar" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button type="submit"><Search size={20} /></button>
            </form>
            <Link to="/cart" className="icon-btn cart-icon-wrapper">
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </Link>

            {/* Avatar with Dropdown */}
            <div className="avatar-wrapper"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <button className="avatar-btn">
                <User size={20} />
              </button>

              {showDropdown && (
                <div className="avatar-dropdown">
                  {isLoggedIn() ? (
                    <>
                      <Link to="/account" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                        <User size={16} /> My Account
                      </Link>
                      <Link to="/cart" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                        <Package size={16} /> Đơn hàng của tôi
                      </Link>
                      {user?.role === 'ADMIN' && (
                        <Link to="/admin" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                          <Package size={16} /> Admin Panel
                        </Link>
                      )}
                      <button className="dropdown-item logout-item" onClick={handleLogout}>
                        <LogOut size={16} /> Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                        <User size={16} /> Đăng nhập
                      </Link>
                      <Link to="/signup" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                        <User size={16} /> Đăng ký
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
