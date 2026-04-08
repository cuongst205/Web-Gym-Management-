import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Eye, RefreshCw, Search } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { formatPrice, STATUS_COLORS } from '../mockData'
import { fetchApi } from '../../api/apiClient'
import '../AdminLayout.css'
import './AdminOrders.css'

const TABS = ['Tất cả', 'Chờ xử lý', 'Đang giao', 'Đã hoàn thành', 'Đã hủy']
const STATUS_OPTIONS = ['Chờ xử lý', 'Đang giao', 'Đã hoàn thành', 'Đã hủy']

const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('Tất cả')
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const perPage = 7

  // Status update modal state
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [newStatus, setNewStatus] = useState('')
  const [updating, setUpdating] = useState(false)

  const fetchOrders = async () => {
    try {
      const data = await fetchApi('/orders')
      setOrders(data.map(o => ({
        id: String(o.orderId),
        customer: o.user ? o.user.username : 'Khách vãng lai',
        date: o.orderDate ? o.orderDate.replace('T', ' ').substring(0, 16) : '',
        total: o.totalAmount,
        status: o.orderStatus
      })))
    } catch (error) {
      console.error('Lỗi khi tải danh sách đơn hàng:', error)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const filtered = orders.filter(o => {
    const matchTab = activeTab === 'Tất cả' || o.status === activeTab
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchSearch
  })

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)

  const openStatusModal = (order) => {
    setSelectedOrder(order)
    setNewStatus(order.status)
    setShowStatusModal(true)
  }

  const handleUpdateStatus = async () => {
    if (!selectedOrder || !newStatus) return
    setUpdating(true)
    try {
      await fetchApi(`/orders/${selectedOrder.id}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status: newStatus }),
      })
      await fetchOrders()
      setShowStatusModal(false)
      setSelectedOrder(null)
    } catch (error) {
      alert('Lỗi cập nhật trạng thái: ' + error.message)
    } finally {
      setUpdating(false)
    }
  }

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
                          <Eye size={14} /> Xem
                        </Link>
                        <button className="btn-admin-primary" 
                          style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
                          onClick={() => openStatusModal(o)}>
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

      {/* Status Update Modal */}
      {showStatusModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowStatusModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 420 }}>
            <h2>Cập nhật trạng thái đơn hàng</h2>
            <p style={{ color: '#666', marginBottom: 16 }}>
              Đơn hàng: <strong>#{selectedOrder.id}</strong> — {selectedOrder.customer}
            </p>
            <div className="modal-field">
              <label>Trạng thái mới</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {STATUS_OPTIONS.map(s => (
                  <label key={s} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
                    borderRadius: 8, border: `2px solid ${newStatus === s ? STATUS_COLORS[s] : '#e5e5e5'}`,
                    cursor: 'pointer', transition: 'all 0.2s',
                    background: newStatus === s ? STATUS_COLORS[s] + '10' : '#fff',
                  }}>
                    <input type="radio" name="status" value={s}
                      checked={newStatus === s}
                      onChange={() => setNewStatus(s)}
                      style={{ accentColor: STATUS_COLORS[s] }}
                    />
                    <span style={{ color: STATUS_COLORS[s], fontWeight: 500 }}>{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="modal-actions" style={{ marginTop: 20 }}>
              <button className="btn-admin-secondary" onClick={() => setShowStatusModal(false)}>Hủy</button>
              <button className="btn-admin-primary" onClick={handleUpdateStatus} disabled={updating || newStatus === selectedOrder.status}>
                {updating ? 'Đang cập nhật...' : 'Xác nhận cập nhật'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

export default AdminOrders
