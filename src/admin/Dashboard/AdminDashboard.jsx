import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Package, ShoppingBag, Users, TrendingUp, Eye, BarChart3, PieChart } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { formatPrice, STATUS_COLORS } from '../mockData'
import { fetchApi } from '../../api/apiClient'
import '../AdminLayout.css'
import './AdminDashboard.css'

// Helpers
const MONTH_NAMES = ['Th1','Th2','Th3','Th4','Th5','Th6','Th7','Th8','Th9','Th10','Th11','Th12']

function buildMonthlyRevenue(orders) {
  const map = {}
  orders.forEach(o => {
    if (o.orderStatus === 'Đã hủy') return
    const d = o.orderDate ? new Date(o.orderDate) : null
    if (!d) return
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`
    map[key] = (map[key] || 0) + Number(o.totalAmount || 0)
  })
  const sorted = Object.entries(map).sort((a,b) => a[0].localeCompare(b[0]))
  // Show last 6 months at most
  const recent = sorted.slice(-6)
  return recent.map(([key, value]) => {
    const [,m] = key.split('-')
    return { month: MONTH_NAMES[parseInt(m,10)-1], value }
  })
}

function buildStatusStats(orders) {
  const map = {}
  orders.forEach(o => {
    map[o.orderStatus] = (map[o.orderStatus] || 0) + 1
  })
  return Object.entries(map).map(([status, count]) => ({ status, count }))
}

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  })
  const [products, setProducts] = useState([])
  const [recentOrders, setRecentOrders] = useState([])
  const [monthlyRevenue, setMonthlyRevenue] = useState([])
  const [statusStats, setStatusStats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [productsData, ordersData, usersData] = await Promise.all([
          fetchApi('/products'),
          fetchApi('/orders'),
          fetchApi('/users'),
        ])

        // Calculate total revenue from completed orders
        const totalRevenue = ordersData
          .filter(o => o.orderStatus === 'Đã hoàn thành' || o.orderStatus === 'Đang giao')
          .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

        setStats({
          totalProducts: productsData.length,
          totalOrders: ordersData.length,
          totalUsers: usersData.length,
          totalRevenue,
        })

        // Monthly revenue chart data
        setMonthlyRevenue(buildMonthlyRevenue(ordersData))

        // Order status distribution
        setStatusStats(buildStatusStats(ordersData))

        // Top products
        setProducts(productsData.slice(0, 5).map(p => ({
          id: p.productId,
          name: p.productName,
          price: p.price,
          stock: p.stockQuantity,
          image: p.thumbnail || '',
        })))

        // Recent orders (5 latest)
        setRecentOrders(ordersData.slice(0, 5).map(o => ({
          id: String(o.orderId),
          customer: o.user ? o.user.username : 'Khách vãng lai',
          date: o.orderDate ? o.orderDate.replace('T', ' ').substring(0, 16) : '',
          total: o.totalAmount,
          status: o.orderStatus,
        })))
      } catch (error) {
        console.error('Lỗi khi tải dashboard:', error)
      } finally {
        setLoading(false)
      }
    }
    loadDashboard()
  }, [])

  const maxRevenue = Math.max(...monthlyRevenue.map(m => m.value), 1)
  const totalOrders = statusStats.reduce((s, i) => s + i.count, 0)

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <h1>Bảng điều khiển</h1>
      </div>

      <div className="dashboard-content">
        {/* Stats Cards */}
        <div className="dashboard-stats">
          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
              <Package size={24} />
            </div>
            <div className="stat-card-info">
              <h3>{loading ? '—' : stats.totalProducts}</h3>
              <p>Sản phẩm</p>
            </div>
          </div>
          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
              <ShoppingBag size={24} />
            </div>
            <div className="stat-card-info">
              <h3>{loading ? '—' : stats.totalOrders}</h3>
              <p>Đơn hàng</p>
            </div>
          </div>
          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
              <Users size={24} />
            </div>
            <div className="stat-card-info">
              <h3>{loading ? '—' : stats.totalUsers}</h3>
              <p>Người dùng</p>
            </div>
          </div>
          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #43e97b, #38f9d7)' }}>
              <TrendingUp size={24} />
            </div>
            <div className="stat-card-info">
              <h3>{loading ? '—' : formatPrice(stats.totalRevenue)}</h3>
              <p>Doanh thu</p>
            </div>
          </div>
        </div>

        {/* Revenue Chart + Status Chart */}
        <div className="dashboard-grid">
          {/* Monthly Revenue Bar Chart */}
          <div className="admin-card">
            <div className="chart-header">
              <div className="chart-title-row">
                <BarChart3 size={20} style={{ color: 'var(--admin-accent)' }} />
                <h2 className="section-label" style={{ marginBottom: 0 }}>Doanh thu theo tháng</h2>
              </div>
            </div>
            <div className="revenue-chart-container">
              {monthlyRevenue.length === 0 ? (
                <div className="chart-empty">Chưa có dữ liệu doanh thu</div>
              ) : (
                <div className="bar-chart">
                  {monthlyRevenue.map((m, i) => {
                    const pct = (m.value / maxRevenue) * 100
                    return (
                      <div className="bar-group" key={i}>
                        <div className="bar-tooltip">{formatPrice(m.value)}</div>
                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{ height: `${Math.max(pct, 4)}%` }}
                          />
                        </div>
                        <span className="bar-label">{m.month}</span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Order Status Distribution */}
          <div className="admin-card">
            <div className="chart-header">
              <div className="chart-title-row">
                <PieChart size={20} style={{ color: 'var(--admin-accent)' }} />
                <h2 className="section-label" style={{ marginBottom: 0 }}>Phân bố đơn hàng</h2>
              </div>
            </div>
            <div className="status-chart-container">
              {statusStats.length === 0 ? (
                <div className="chart-empty">Chưa có dữ liệu</div>
              ) : (
                <>
                  {/* Donut chart */}
                  <div className="donut-wrapper">
                    <svg viewBox="0 0 36 36" className="donut-svg">
                      {(() => {
                        let offset = 0
                        return statusStats.map((item, i) => {
                          const pct = (item.count / totalOrders) * 100
                          const dash = `${pct} ${100 - pct}`
                          const color = STATUS_COLORS[item.status] || '#888'
                          const el = (
                            <circle
                              key={i}
                              cx="18" cy="18" r="15.915"
                              fill="none"
                              stroke={color}
                              strokeWidth="3.5"
                              strokeDasharray={dash}
                              strokeDashoffset={-offset}
                              strokeLinecap="round"
                            />
                          )
                          offset += pct
                          return el
                        })
                      })()}
                    </svg>
                    <div className="donut-center">
                      <span className="donut-total">{totalOrders}</span>
                      <span className="donut-label">đơn hàng</span>
                    </div>
                  </div>
                  {/* Legend */}
                  <div className="status-legend">
                    {statusStats.map((item, i) => (
                      <div className="legend-item" key={i}>
                        <span className="legend-dot" style={{ background: STATUS_COLORS[item.status] || '#888' }} />
                        <span className="legend-text">{item.status}</span>
                        <span className="legend-count">{item.count}</span>
                        <span className="legend-pct">{((item.count / totalOrders) * 100).toFixed(0)}%</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Tables row */}
        <div className="dashboard-grid">
          {/* Products Table */}
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 className="section-label" style={{ marginBottom: 0 }}>Sản phẩm</h2>
              <Link to="/admin/products" className="btn-admin-edit" style={{ fontSize: '0.8rem' }}>
                Xem tất cả →
              </Link>
            </div>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Sản phẩm</th>
                    <th>Tên sản phẩm</th>
                    <th>Giá</th>
                    <th>Tồn kho</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td><img src={p.image} alt={p.name} className="product-thumb" /></td>
                      <td>{p.name}</td>
                      <td style={{ color: 'var(--admin-accent)', fontWeight: 600 }}>{formatPrice(p.price)}</td>
                      <td>{p.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 className="section-label" style={{ marginBottom: 0 }}>Đơn hàng gần đây</h2>
              <Link to="/admin/orders" className="btn-admin-edit" style={{ fontSize: '0.8rem' }}>
                Xem tất cả →
              </Link>
            </div>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Khách hàng</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', color: '#aaa', padding: '2rem' }}>Chưa có đơn hàng nào</td></tr>
                  ) : recentOrders.map(o => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600 }}>#{o.id}</td>
                      <td>{o.customer}</td>
                      <td>{formatPrice(o.total)}</td>
                      <td>
                        <span className="status-badge"
                          style={{ backgroundColor: STATUS_COLORS[o.status] + '20', color: STATUS_COLORS[o.status] }}>
                          {o.status}
                        </span>
                      </td>
                      <td>
                        <Link to={`/admin/orders/${o.id}`} className="btn-admin-edit" style={{ padding: '4px 8px' }}>
                          <Eye size={14} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminDashboard
