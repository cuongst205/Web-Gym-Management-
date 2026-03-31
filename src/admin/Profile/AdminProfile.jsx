import { useState } from 'react'
import { User, Mail, Phone, MapPin, Shield, Save } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import '../AdminLayout.css'
import './AdminProfile.css'

const AdminProfile = () => {
  const [form, setForm] = useState({
    name: 'Admin User',
    email: 'admin@gymshop.vn',
    phone: '+84 901 234 567',
    address: '111 Nguyễn Trãi, Thanh Xuân, Hà Nội',
    role: 'Quản trị viên',
  })
  const [editing, setEditing] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSave = (e) => {
    e.preventDefault()
    setEditing(false)
    alert('Đã cập nhật thông tin thành công!')
  }

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <h1>Thông tin Admin</h1>
      </div>

      <div style={{ padding: '0 1.5rem 2rem' }}>
        <div className="profile-layout">
          {/* Avatar card */}
          <div className="admin-card profile-avatar-card">
            <div className="profile-avatar">A</div>
            <h3>{form.name}</h3>
            <p className="profile-role">
              <Shield size={14} /> {form.role}
            </p>
            <div className="profile-stats">
              <div>
                <span className="stat-num">7</span>
                <span className="stat-label">Đơn hàng hôm nay</span>
              </div>
              <div>
                <span className="stat-num">5</span>
                <span className="stat-label">Sản phẩm mới</span>
              </div>
            </div>
          </div>

          {/* Info form */}
          <div className="admin-card profile-info-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h3 style={{ fontWeight: 600 }}>Thông tin cá nhân</h3>
              {!editing && (
                <button className="btn-admin-primary" onClick={() => setEditing(true)}>
                  Chỉnh sửa
                </button>
              )}
            </div>

            <form onSubmit={handleSave}>
              <div className="profile-field">
                <label><User size={16} /> Họ và tên</label>
                {editing
                  ? <input name="name" value={form.name} onChange={handleChange} />
                  : <span>{form.name}</span>}
              </div>
              <div className="profile-field">
                <label><Mail size={16} /> Email</label>
                {editing
                  ? <input name="email" type="email" value={form.email} onChange={handleChange} />
                  : <span>{form.email}</span>}
              </div>
              <div className="profile-field">
                <label><Phone size={16} /> Điện thoại</label>
                {editing
                  ? <input name="phone" value={form.phone} onChange={handleChange} />
                  : <span>{form.phone}</span>}
              </div>
              <div className="profile-field">
                <label><MapPin size={16} /> Địa chỉ</label>
                {editing
                  ? <input name="address" value={form.address} onChange={handleChange} />
                  : <span>{form.address}</span>}
              </div>
              <div className="profile-field">
                <label><Shield size={16} /> Vai trò</label>
                <span style={{ color: 'var(--admin-accent)', fontWeight: 600 }}>{form.role}</span>
              </div>

              {editing && (
                <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                  <button type="submit" className="btn-admin-primary">
                    <Save size={14} /> Lưu thay đổi
                  </button>
                  <button type="button" className="btn-admin-secondary" onClick={() => setEditing(false)}>
                    Hủy
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminProfile
