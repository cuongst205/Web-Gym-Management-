import { useState, useEffect } from 'react'
import { User, Mail, Phone, MapPin, Shield, Save } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { fetchApi } from '../../api/apiClient'
import '../AdminLayout.css'
import './AdminProfile.css'

const AdminProfile = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    role: '',
  })
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [userId, setUserId] = useState(null)

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedUser = localStorage.getItem('authUser')
        if (savedUser) {
          const authUser = JSON.parse(savedUser)
          setUserId(authUser.userId)

          // Fetch fresh data from API
          const users = await fetchApi('/users')
          const currentUser = users.find(u => u.userId === authUser.userId)

          if (currentUser) {
            setForm({
              name: currentUser.username || '',
              email: currentUser.email || '',
              phone: currentUser.phone || '',
              address: currentUser.address || '',
              role: currentUser.role === 'ADMIN' ? 'Quản trị viên' : 'Người dùng',
            })
          }
        }
      } catch (error) {
        console.error('Lỗi khi tải thông tin:', error)
      } finally {
        setLoading(false)
      }
    }
    loadProfile()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSave = async (e) => {
    e.preventDefault()
    if (!userId) return

    setSaving(true)
    try {
      await fetchApi(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify({
          username: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
        })
      })

      // Update localStorage
      const savedUser = localStorage.getItem('authUser')
      if (savedUser) {
        const authUser = JSON.parse(savedUser)
        authUser.username = form.name
        authUser.email = form.email
        localStorage.setItem('authUser', JSON.stringify(authUser))
      }

      setEditing(false)
      alert('Đã cập nhật thông tin thành công!')
    } catch (error) {
      alert('Lỗi cập nhật: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const initials = form.name ? form.name.substring(0, 1).toUpperCase() : 'A'

  if (loading) {
    return (
      <AdminLayout>
        <div style={{ padding: '3rem', textAlign: 'center', color: '#aaa' }}>
          Đang tải thông tin...
        </div>
      </AdminLayout>
    )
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
            <div className="profile-avatar">{initials}</div>
            <h3>{form.name || 'Admin'}</h3>
            <p className="profile-role">
              <Shield size={14} /> {form.role}
            </p>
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
                  : <span>{form.phone || '—'}</span>}
              </div>
              <div className="profile-field">
                <label><MapPin size={16} /> Địa chỉ</label>
                {editing
                  ? <input name="address" value={form.address} onChange={handleChange} />
                  : <span>{form.address || '—'}</span>}
              </div>
              <div className="profile-field">
                <label><Shield size={16} /> Vai trò</label>
                <span style={{ color: 'var(--admin-accent)', fontWeight: 600 }}>{form.role}</span>
              </div>

              {editing && (
                <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                  <button type="submit" className="btn-admin-primary" disabled={saving}>
                    <Save size={14} /> {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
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
