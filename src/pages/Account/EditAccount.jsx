import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Account.css'

const EditAccount = () => {
  const navigate = useNavigate()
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
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      const u = JSON.parse(storedUser)
      setForm(prev => ({
        ...prev,
        ...u
      }))
    } else {
      navigate('/login')
    }
  }, [navigate])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      alert('Mật khẩu mới không khớp!')
      return
    }
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      const updatedUser = {
        ...JSON.parse(storedUser),
        name: form.name,
        phone: form.phone,
        email: form.email,
        address: form.address,
      }
      if (form.newPassword) {
        updatedUser.password = form.newPassword
      }
      localStorage.setItem('currentUser', JSON.stringify(updatedUser))
    }
    alert('Đã lưu thay đổi!')
    navigate('/account')
  }

  const handleCancel = () => {
    navigate('/account')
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
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditAccount
