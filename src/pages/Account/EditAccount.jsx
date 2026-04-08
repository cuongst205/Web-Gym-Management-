import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchApi } from '../../api/apiClient'
import './Account.css'

const EditAccount = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [userId, setUserId] = useState(null)

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedUser = localStorage.getItem('authUser')
        if (storedUser) {
          const authUser = JSON.parse(storedUser)
          setUserId(authUser.userId)

          // Fetch fresh data from API
          const currentUser = await fetchApi(`/users/${authUser.userId}`)

          if (currentUser) {
            setForm(prev => ({
              ...prev,
              name: currentUser.username || '',
              email: currentUser.email || '',
              phone: currentUser.phone || '',
              address: currentUser.address || '',
            }))
          }
        } else {
          navigate('/login')
        }
      } catch (error) {
        console.error('Lỗi khi tải thông tin:', error)
      } finally {
        setLoading(false)
      }
    }
    loadProfile()
  }, [navigate])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      alert('Mật khẩu mới không khớp!')
      return
    }

    if (!userId) return

    setSaving(true)
    try {
      const payload = {
        username: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
      }
      
      if (form.newPassword) {
        payload.password = form.newPassword
      }

      await fetchApi(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      })

      // Update localStorage
      const storedUser = localStorage.getItem('authUser')
      if (storedUser) {
        const u = JSON.parse(storedUser)
        u.username = form.name
        u.email = form.email
        localStorage.setItem('authUser', JSON.stringify(u))
      }

      alert('Đã lưu thay đổi!')
      navigate('/account')
    } catch (error) {
      alert('Lỗi cập nhật: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    navigate('/account')
  }

  if (loading) {
    return (
      <div className="account-page container">
        <div style={{ padding: '3rem', textAlign: 'center', color: '#aaa' }}>
          Đang tải thông tin...
        </div>
      </div>
    )
  }

  return (
    <div className="account-page container">
      <div className="account-card">
        <h2 className="account-title" style={{ color: 'var(--primary-color)' }}>Chỉnh sửa thông tin cá nhân</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Tên</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Tên" />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Số điện thoại" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input name="address" value={form.address} onChange={handleChange} placeholder="Địa chỉ" />
            </div>
          </div>

          <h3 className="password-title">Password Changes</h3>

          <div className="form-group full">
            <input name="currentPassword" type="password" value={form.currentPassword}
              onChange={handleChange} placeholder="Current Password" />
          </div>
          <div className="form-group full">
            <input name="newPassword" type="password" value={form.newPassword}
              onChange={handleChange} placeholder="New Password" />
          </div>
          <div className="form-group full">
            <input name="confirmPassword" type="password" value={form.confirmPassword}
              onChange={handleChange} placeholder="Confirm New Password" />
          </div>

          <div className="account-actions">
            <button type="button" className="btn-cancel" onClick={handleCancel}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Đang lưu...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditAccount
