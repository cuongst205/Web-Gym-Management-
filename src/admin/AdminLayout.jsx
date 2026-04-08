import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingBag, Users, User, LogOut, ChevronLeft } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import './AdminLayout.css'

const AdminLayout = ({ children }) => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  // Get admin info from AuthContext or localStorage
  const adminName = user?.username || 'Admin'
  const adminEmail = user?.email || 'admin@gymshop.vn'
  const initials = adminName ? adminName.substring(0, 1).toUpperCase() : 'A'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className={`admin-wrapper ${collapsed ? 'collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="admin-logo">
            <span className="logo-icon">GS</span>
            {!collapsed && <span className="logo-text">GymShop Admin</span>}
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <LayoutDashboard size={20} />
            {!collapsed && <span>Bảng điều khiển</span>}
          </NavLink>
          <NavLink to="/admin/products" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Package size={20} />
            {!collapsed && <span>Quản lý sản phẩm</span>}
          </NavLink>
          <NavLink to="/admin/orders" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <ShoppingBag size={20} />
            {!collapsed && <span>Quản lý đơn hàng</span>}
          </NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Users size={20} />
            {!collapsed && <span>Quản lý người dùng</span>}
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="admin-user">
            <div className="user-avatar">{initials}</div>
            {!collapsed && (
              <div className="user-info">
                <span className="user-name">{adminName}</span>
                <span className="user-email">{adminEmail}</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <>
              <NavLink to="/admin/profile" className="nav-item">
                <User size={18} />
                <span>Thông tin</span>
              </NavLink>
              <button className="nav-item logout-btn" onClick={handleLogout}>
                <LogOut size={18} />
                <span>Đăng xuất</span>
              </button>
            </>
          )}
        </div>

        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          <ChevronLeft size={16} style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
        </button>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {children}
        <footer className="admin-footer">
          © 2026 GymShop Admin. Tất cả quyền được bảo lưu.
        </footer>
      </main>
    </div>
  )
}

export default AdminLayout
