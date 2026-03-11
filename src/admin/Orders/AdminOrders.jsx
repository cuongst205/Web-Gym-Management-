import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, RefreshCw, Search } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { MOCK_ORDERS, formatPrice, STATUS_COLORS } from '../mockData'
import '../AdminLayout.css'
import './AdminOrders.css'

const TABS = ['Tất cả', 'Chờ xử lý', 'Đang giao', 'Đã hoàn thành', 'Đã hủy']

const AdminOrders = () => {
  const [activeTab, setActiveTab] = useState('Tất cả')
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const perPage = 7

  const filtered = MOCK_ORDERS.filter(o => {
    const matchTab = activeTab === 'Tất cả' || o.status === activeTab
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchSearch
  })

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <h1>Danh sách đơn hàng</h1>
      </div>

      <div style={{ padding: '0 1.5rem 1.5rem' }}>
        {/* Tabs + Search */}
        <div className="orders-toolbar">
          <div className="order-tabs">
            {TABS.map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => { setActiveTab(tab); setCurrentPage(1) }}
              >{tab}</button>
            ))}
          </div>
          <div className="order-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Tìm kiếm mã đơn hoặc tên khách hàng..."
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1) }}
            />
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Mã đơn hàng</th>
                  <th>Tên khách hàng</th>
                  <th>Ngày đặt hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: 'center', color: '#aaa', padding: '2rem' }}>Không có đơn hàng nào</td></tr>
                ) : paginated.map(o => (
                  <tr key={o.id}>
                    <td style={{ fontWeight: 600 }}>#{o.id}</td>
                    <td>{o.customer}</td>
                    <td>{o.date}</td>
                    <td>{formatPrice(o.total)}</td>
                    <td>
                      <span className="status-badge"
                        style={{ backgroundColor: STATUS_COLORS[o.status] + '20', color: STATUS_COLORS[o.status] }}>
                        {o.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`/admin/orders/${o.id}`} className="btn-admin-edit">
                          <Eye size={14} /> Xem chi tiết
                        </Link>
                        <button className="btn-admin-primary" style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}>
                          <RefreshCw size={14} /> Cập nhật
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button className="page-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}>‹ Previous</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} className={`page-btn ${n === currentPage ? 'active' : ''}`}
                  onClick={() => setCurrentPage(n)}>{n}</button>
              ))}
              <button className="page-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}>Next ›</button>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminOrders
