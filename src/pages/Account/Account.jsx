import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Mail, Phone, MapPin, Shield } from 'lucide-react'
import './Account.css'

const Account = () => {
  const navigate = useNavigate()

  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      navigate('/login')
    }
  }, [navigate])

  return (
    <div className="account-page container">
      <div className="account-card display-card" style={{ maxWidth: '900px' }}>
        <div className="account-display-header">
          <h2 className="account-title m-0" style={{ color: '#1a1a1a' }}>Thông tin cá nhân</h2>
          <button className="btn btn-primary btn-edit-profile" onClick={() => navigate('/account/edit')}>
            Chỉnh sửa
          </button>
        </div>

        <div className="profile-details">
          <div className="profile-detail-row">
            <div className="detail-label">
              <User size={18} /> <span>Họ và tên</span>
            </div>
            <div className="detail-value">{user.name}</div>
          </div>

          <div className="profile-detail-row">
            <div className="detail-label">
              <Mail size={18} /> <span>Email</span>
            </div>
            <div className="detail-value">{user.email}</div>
          </div>

          <div className="profile-detail-row">
            <div className="detail-label">
              <Phone size={18} /> <span>Điện thoại</span>
            </div>
            <div className="detail-value">{user.phone}</div>
          </div>

          <div className="profile-detail-row">
            <div className="detail-label">
              <MapPin size={18} /> <span>Địa chỉ</span>
            </div>
            <div className="detail-value">{user.address}</div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Account
