import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { MOCK_ORDERS, formatPrice, STATUS_COLORS } from '../mockData'
import '../AdminLayout.css'
import './AdminOrderDetail.css'

const AdminOrderDetail = () => {
  const { id } = useParams()
  const order = MOCK_ORDERS.find(o => o.id === id)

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

  return (
    <AdminLayout>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Chi tiết đơn hàng</h1>
        <div style={{ display: 'flex', gap: 12 }}>
          <span className="status-badge"
            style={{ backgroundColor: STATUS_COLORS[order.status] + '20', color: STATUS_COLORS[order.status], padding: '6px 14px' }}>
            {order.status}
          </span>
          <button className="btn-admin-primary">
            <RefreshCw size={14} /> Cập nhật trạng thái
          </button>
        </div>
      </div>

      <div style={{ padding: '0 1.5rem 2rem' }}>
        <Link to="/admin/orders" className="btn-admin-secondary" style={{ marginBottom: 16, display: 'inline-flex' }}>
          <ArrowLeft size={16} /> Quay lại danh sách đơn hàng
        </Link>

        <div className="admin-card order-info">
          <div>
            <p className="order-id">Mã đơn hàng: <strong>#{order.id}</strong></p>
            <p>Khách hàng: <strong>{order.customer}</strong></p>
            <p>Ngày đặt hàng: <strong>{order.date} lúc 14:30</strong></p>
          </div>
        </div>

        <div className="admin-card" style={{ marginTop: 16 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 16 }}>Sản phẩm trong đơn hàng</h3>
          <div className="order-items-grid">
            {order.items.map((item, i) => (
              <div key={i} className="order-item-card">
                <img src={item.image} alt={item.name} />
                <div className="order-item-info">
                  <p className="item-name">{item.name}</p>
                  <p>Số lượng: <strong>{item.qty}</strong></p>
                  <p>Đơn giá: <strong>{formatPrice(item.price)}</strong></p>
                  <p className="item-total">Thành tiền: <strong>{formatPrice(item.price * item.qty)}</strong></p>
                </div>
              </div>
            ))}
          </div>

          <div className="order-total-row">
            <span>Tổng cộng:</span>
            <span className="order-grand-total">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminOrderDetail
