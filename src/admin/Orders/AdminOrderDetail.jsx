import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { formatPrice, STATUS_COLORS } from '../mockData'
import { fetchApi } from '../../api/apiClient'
import '../AdminLayout.css'
import './AdminOrderDetail.css'

const STATUS_OPTIONS = ['Chờ xử lý', 'Đang giao', 'Đã hoàn thành', 'Đã hủy']

const AdminOrderDetail = () => {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)
  const [updating, setUpdating] = useState(false)

  const fetchOrder = async () => {
    try {
      const data = await fetchApi(`/orders/${id}`)
      setOrder(data)
    } catch (error) {
      console.error('Lỗi khi tải đơn hàng:', error)
      setOrder(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrder()
  }, [id])

  const handleUpdateStatus = async (newStatus) => {
    setUpdating(true)
    try {
      await fetchApi(`/orders/${id}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status: newStatus }),
      })
      await fetchOrder()
      setShowStatusDropdown(false)
    } catch (error) {
      alert('Lỗi cập nhật trạng thái: ' + error.message)
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div style={{ padding: '3rem', textAlign: 'center', color: '#aaa' }}>
          Đang tải đơn hàng...
        </div>
      </AdminLayout>
    )
  }

  if (!order) {
    return (
      <AdminLayout>
        <div style={{ padding: '3rem', textAlign: 'center' }}>
          <h2>Không tìm thấy đơn hàng #{id}</h2>
          <Link to="/admin/orders" className="btn-admin-secondary" style={{ marginTop: 16, display: 'inline-flex' }}>
            Quay lại danh sách đơn hàng
          </Link>
        </div>
      </AdminLayout>
    )
  }

  const orderDate = order.orderDate
    ? new Date(order.orderDate).toLocaleString('vi-VN')
    : ''

  return (
    <AdminLayout>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Chi tiết đơn hàng</h1>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', position: 'relative' }}>
          <span className="status-badge"
            style={{ backgroundColor: STATUS_COLORS[order.orderStatus] + '20', color: STATUS_COLORS[order.orderStatus], padding: '6px 14px' }}>
            {order.orderStatus}
          </span>
          <div style={{ position: 'relative' }}>
            <button className="btn-admin-primary" onClick={() => setShowStatusDropdown(!showStatusDropdown)} disabled={updating}>
              <RefreshCw size={14} /> {updating ? 'Đang cập nhật...' : 'Cập nhật trạng thái'}
            </button>
            {showStatusDropdown && (
              <div style={{
                position: 'absolute', top: '100%', right: 0, marginTop: 4,
                background: '#fff', border: '1px solid #e5e5e5', borderRadius: 8,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10, minWidth: 180,
                overflow: 'hidden'
              }}>
                {STATUS_OPTIONS.map(s => (
                  <button key={s}
                    onClick={() => handleUpdateStatus(s)}
                    style={{
                      display: 'block', width: '100%', padding: '10px 16px',
                      textAlign: 'left', border: 'none', background: order.orderStatus === s ? '#f5f5f5' : '#fff',
                      cursor: 'pointer', fontSize: '0.875rem',
                      color: STATUS_COLORS[s] || '#333', fontWeight: order.orderStatus === s ? 600 : 400,
                    }}
                    onMouseEnter={e => e.target.style.background = '#f9f9f9'}
                    onMouseLeave={e => e.target.style.background = order.orderStatus === s ? '#f5f5f5' : '#fff'}
                  >
                    {s} {order.orderStatus === s && '✓'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ padding: '0 1.5rem 2rem' }}>
        <Link to="/admin/orders" className="btn-admin-secondary" style={{ marginBottom: 16, display: 'inline-flex' }}>
          <ArrowLeft size={16} /> Quay lại danh sách đơn hàng
        </Link>

        <div className="admin-card order-info">
          <div>
            <p className="order-id">Mã đơn hàng: <strong>#{order.orderId}</strong></p>
            <p>Khách hàng: <strong>{order.user ? order.user.username : 'Khách vãng lai'}</strong></p>
            <p>Email: <strong>{order.user ? order.user.email : '—'}</strong></p>
            <p>Ngày đặt hàng: <strong>{orderDate}</strong></p>
          </div>
        </div>

        <div className="admin-card" style={{ marginTop: 16 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 16 }}>Sản phẩm trong đơn hàng</h3>
          {order.orderDetails && order.orderDetails.length > 0 ? (
            <>
              <div className="order-items-grid">
                {order.orderDetails.map((detail, i) => (
                  <div key={i} className="order-item-card">
                    <img 
                      src={detail.product?.thumbnail || 'https://via.placeholder.com/220x140?text=No+Image'} 
                      alt={detail.product?.productName || 'Sản phẩm'} 
                    />
                    <div className="order-item-info">
                      <p className="item-name">{detail.product?.productName || 'Sản phẩm không xác định'}</p>
                      <p>Số lượng: <strong>{detail.quantity}</strong></p>
                      <p>Đơn giá: <strong>{formatPrice(detail.unitPrice)}</strong></p>
                      <p className="item-total">Thành tiền: <strong>{formatPrice(detail.unitPrice * detail.quantity)}</strong></p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-total-row">
                <span>Tổng cộng:</span>
                <span className="order-grand-total">{formatPrice(order.totalAmount)}</span>
              </div>
            </>
          ) : (
            <p style={{ color: '#aaa', textAlign: 'center', padding: '2rem' }}>Không có sản phẩm trong đơn hàng này</p>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminOrderDetail
