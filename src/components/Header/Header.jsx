import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, Search, LogOut } from 'lucide-react'
import './Header.css'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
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
            <Link to="/signup">Sign Up</Link>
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
            <Link to="/cart" className="icon-btn">
              <ShoppingCart size={24} />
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
                  <Link to="/account" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                    <User size={16} /> My Account
                  </Link>
                  <Link to="/cart" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                    <ShoppingCart size={16} /> Đơn hàng của tôi
                  </Link>
                  <button className="dropdown-item logout-item" onClick={() => { 
                    setShowDropdown(false); 
                    localStorage.removeItem('currentUser');
                    navigate('/login');
                  }}>
                    <LogOut size={16} /> Logout
                  </button>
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
