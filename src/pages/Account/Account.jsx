import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Mail, Phone, MapPin, Shield } from 'lucide-react'
import { fetchApi } from '../../api/apiClient'
import './Account.css'

const Account = () => {
  const navigate = useNavigate()

  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedUser = localStorage.getItem('authUser')
        if (storedUser) {
          const authUser = JSON.parse(storedUser)

          // Fetch fresh data from API
          const currentUser = await fetchApi(`/users/${authUser.userId}`)

          if (currentUser) {
            setUser({
              name: currentUser.username || '',
              email: currentUser.email || '',
              phone: currentUser.phone || '',
              address: currentUser.address || '',
            })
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
            <div className="detail-value">{user.phone || '—'}</div>
          </div>

          <div className="profile-detail-row">
            <div className="detail-label">
              <MapPin size={18} /> <span>Địa chỉ</span>
            </div>
            <div className="detail-value">{user.address || '—'}</div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Account
