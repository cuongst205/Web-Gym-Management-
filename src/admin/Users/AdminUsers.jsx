import { useEffect, useState } from 'react'
import { Search, UserPlus, Edit2, Trash2, Eye, Users, UserCheck, UserX, Clock, X, AlertTriangle, Lock, Unlock } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { fetchApi } from '../../api/apiClient'
import '../AdminLayout.css'
import './AdminUsers.css'

const AVATAR_COLORS = [
  '#667eea', '#764ba2', '#11998e', '#38ef7d', '#eb3349',
  '#f45c43', '#F5A623', '#4A90E2', '#DB4444', '#27AE60',
]

const getAvatarColor = (id) => {
  const idx = parseInt(String(id).replace(/\D/g, ''), 10) || 0
  return AVATAR_COLORS[idx % AVATAR_COLORS.length]
}

const getInitials = (name) => {
  if (!name) return '?'
  const parts = name.split(' ')
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.substring(0, 2).toUpperCase()
}

const TABS = ['Tất cả', 'Hoạt động', 'Bị khóa']

const AdminUsers = () => {
  const [users, setUsers] = useState([])
  
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const data = await fetchApi('/users')
      setUsers(data.map(u => ({
        id: String(u.userId),
        name: u.username,
        email: u.email,
        phone: u.phone || '',
        address: u.address || '',
        role: u.role ? u.role.toLowerCase() : 'user',
        status: 'active',
        joinDate: u.createdAt ? u.createdAt.substring(0, 10) : '',
        totalOrders: 0
      })))
    } catch (error) {
      console.error('Lỗi khi tải danh sách users:', error)
    }
  }

  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('Tất cả')
  const [currentPage, setCurrentPage] = useState(1)
  const perPage = 8

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  // Form state
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', address: '', role: 'user', password: '',
  })

  // Filtering
  const filtered = users.filter(u => {
    const matchTab =
      activeTab === 'Tất cả' ||
      (activeTab === 'Hoạt động' && u.status === 'active') ||
      (activeTab === 'Bị khóa' && u.status === 'locked')
    const q = search.toLowerCase()
    const matchSearch =
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone.includes(q) ||
      u.id.toLowerCase().includes(q)
    return matchTab && matchSearch
  })

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)

  // Stats
  const totalUsers = users.length
  const activeUsers = users.filter(u => u.status === 'active').length
  const lockedUsers = users.filter(u => u.status === 'locked').length
  const newThisMonth = users.filter(u => u.joinDate >= '2024-01-01').length

  // Handlers
  const openAdd = () => {
    setFormData({ name: '', email: '', phone: '', address: '', role: 'user', password: '' })
    setShowAddModal(true)
  }

  const openEdit = (user) => {
    setSelectedUser(user)
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      role: user.role,
      password: '',
    })
    setShowEditModal(true)
  }

  const openDetail = (user) => {
    setSelectedUser(user)
    setShowDetailModal(true)
  }

  const openDelete = (user) => {
    setSelectedUser(user)
    setShowDeleteConfirm(true)
  }

  const toggleLock = (userId) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === userId
          ? { ...u, status: u.status === 'active' ? 'locked' : 'active' }
          : u
      )
    )
  }

  const handleAdd = async () => {
    if (!formData.name || !formData.email) return
    try {
      await fetchApi('/users', {
        method: 'POST',
        body: JSON.stringify({
          username: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          role: formData.role === 'admin' ? 'ADMIN' : 'CUSTOMER',
          password: formData.password || '123456'
        })
      })
      await fetchData()
      setShowAddModal(false)
    } catch (e) {
      alert("Lỗi thêm user: " + e.message)
    }
  }

  const handleEdit = async () => {
    if (!formData.name || !formData.email) return
    try {
      await fetchApi(`/users/${selectedUser.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          username: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          role: formData.role === 'admin' ? 'ADMIN' : 'CUSTOMER',
          password: formData.password || undefined // Only update if filled
        })
      })
      await fetchData()
      setShowEditModal(false)
    } catch (e) {
      alert("Lỗi cập nhật user: " + e.message)
    }
  }

  const handleDelete = async () => {
    try {
      await fetchApi(`/users/${selectedUser.id}`, {
        method: 'DELETE'
      })
      await fetchData()
      setShowDeleteConfirm(false)
    } catch (e) {
      alert("Lỗi xóa user: " + e.message)
    }
  }

  const closeAll = () => {
    setShowAddModal(false)
    setShowEditModal(false)
    setShowDetailModal(false)
    setShowDeleteConfirm(false)
    setSelectedUser(null)
  }

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <h1>Quản lý người dùng</h1>
      </div>

      <div style={{ padding: '0 1.5rem 1.5rem' }}>
        {/* Stats */}
        <div className="users-stats">
          <div className="user-stat-card">
            <div className="stat-icon total"><Users size={22} /></div>
            <div className="stat-info">
              <h3>{totalUsers}</h3>
              <p>Tổng người dùng</p>
            </div>
          </div>
          <div className="user-stat-card">
            <div className="stat-icon active-stat"><UserCheck size={22} /></div>
            <div className="stat-info">
              <h3>{activeUsers}</h3>
              <p>Đang hoạt động</p>
            </div>
          </div>
          <div className="user-stat-card">
            <div className="stat-icon locked-stat"><UserX size={22} /></div>
            <div className="stat-info">
              <h3>{lockedUsers}</h3>
              <p>Bị khóa</p>
            </div>
          </div>
          <div className="user-stat-card">
            <div className="stat-icon new-stat"><Clock size={22} /></div>
            <div className="stat-info">
              <h3>{newThisMonth}</h3>
              <p>Mới trong tháng</p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="users-toolbar">
          <div className="user-tabs">
            {TABS.map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => { setActiveTab(tab); setCurrentPage(1) }}
              >{tab}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="users-search">
              <Search size={16} />
              <input
                type="text"
                placeholder="Tìm kiếm tên, email, SĐT..."
                value={search}
                onChange={e => { setSearch(e.target.value); setCurrentPage(1) }}
              />
            </div>
            <button className="btn-admin-primary" onClick={openAdd}>
              <UserPlus size={16} /> Thêm người dùng
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="admin-card">
          <div className="admin-table-wrapper">
            <table className="admin-table" id="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Người dùng</th>
                  <th>Số điện thoại</th>
                  <th>Vai trò</th>
                  <th>Trạng thái</th>
                  <th>Ngày tham gia</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', color: '#aaa', padding: '2rem' }}>
                      Không tìm thấy người dùng nào
                    </td>
                  </tr>
                ) : paginated.map(u => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 600 }}>{u.id}</td>
                    <td>
                      <div className="user-table-info">
                        <div
                          className="user-table-avatar"
                          style={{ backgroundColor: getAvatarColor(u.id) }}
                        >
                          {getInitials(u.name)}
                        </div>
                        <div>
                          <div className="user-table-name">{u.name}</div>
                          <div className="user-table-email">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{u.phone}</td>
                    <td>
                      <span className={`role-badge ${u.role}`}>
                        {u.role === 'admin' ? 'Quản trị' : 'Người dùng'}
                      </span>
                    </td>
                    <td>
                      <span className={`user-status ${u.status}`}>
                        <span className="dot" />
                        {u.status === 'active' ? 'Hoạt động' : 'Bị khóa'}
                      </span>
                    </td>
                    <td>{u.joinDate}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn-admin-edit" onClick={() => openDetail(u)} title="Xem chi tiết">
                          <Eye size={14} />
                        </button>
                        <button className="btn-admin-edit" onClick={() => openEdit(u)} title="Chỉnh sửa">
                          <Edit2 size={14} />
                        </button>
                        <button
                          className="btn-admin-edit"
                          onClick={() => toggleLock(u.id)}
                          title={u.status === 'active' ? 'Khóa' : 'Mở khóa'}
                          style={{ color: u.status === 'active' ? '#F5A623' : '#27AE60' }}
                        >
                          {u.status === 'active' ? <Lock size={14} /> : <Unlock size={14} />}
                        </button>
                        <button className="btn-admin-danger" onClick={() => openDelete(u)} title="Xóa">
                          <Trash2 size={14} />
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
                disabled={currentPage === 1}>‹</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} className={`page-btn ${n === currentPage ? 'active' : ''}`}
                  onClick={() => setCurrentPage(n)}>{n}</button>
              ))}
              <button className="page-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}>›</button>
            </div>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={closeAll}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Thêm người dùng mới</h2>
            <div className="modal-field">
              <label>Họ và tên *</label>
              <input value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                placeholder="Nhập họ và tên" />
            </div>
            <div className="modal-field">
              <label>Email *</label>
              <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                placeholder="Nhập email" />
            </div>
            <div className="modal-field">
              <label>Số điện thoại</label>
              <input value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                placeholder="Nhập số điện thoại" />
            </div>
            <div className="modal-field">
              <label>Địa chỉ</label>
              <input value={formData.address} onChange={e => setFormData(p => ({ ...p, address: e.target.value }))}
                placeholder="Nhập địa chỉ" />
            </div>
            <div className="modal-field">
              <label>Mật khẩu</label>
              <input type="password" value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))}
                placeholder="Nhập mật khẩu" />
            </div>
            <div className="modal-field">
              <label>Vai trò</label>
              <select value={formData.role} onChange={e => setFormData(p => ({ ...p, role: e.target.value }))}>
                <option value="user">Người dùng</option>
                <option value="admin">Quản trị viên</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn-admin-secondary" onClick={closeAll}>Hủy</button>
              <button className="btn-admin-primary" onClick={handleAdd}>Thêm người dùng</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="modal-overlay" onClick={closeAll}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Chỉnh sửa người dùng</h2>
            <div className="modal-field">
              <label>Họ và tên *</label>
              <input value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="modal-field">
              <label>Email *</label>
              <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
            </div>
            <div className="modal-field">
              <label>Số điện thoại</label>
              <input value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} />
            </div>
            <div className="modal-field">
              <label>Địa chỉ</label>
              <input value={formData.address} onChange={e => setFormData(p => ({ ...p, address: e.target.value }))} />
            </div>
            <div className="modal-field">
              <label>Mật khẩu mới (để trống nếu không đổi)</label>
              <input type="password" value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))}
                placeholder="Nhập mật khẩu mới" />
            </div>
            <div className="modal-field">
              <label>Vai trò</label>
              <select value={formData.role} onChange={e => setFormData(p => ({ ...p, role: e.target.value }))}>
                <option value="user">Người dùng</option>
                <option value="admin">Quản trị viên</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn-admin-secondary" onClick={closeAll}>Hủy</button>
              <button className="btn-admin-primary" onClick={handleEdit}>Lưu thay đổi</button>
            </div>
          </div>
        </div>
      )}

      {/* User Detail Modal */}
      {showDetailModal && selectedUser && (
        <div className="modal-overlay" onClick={closeAll}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className="user-detail-header">
                <div className="user-detail-avatar" style={{ backgroundColor: getAvatarColor(selectedUser.id) }}>
                  {getInitials(selectedUser.name)}
                </div>
                <div className="user-detail-meta">
                  <h2>{selectedUser.name}</h2>
                  <p>{selectedUser.email}</p>
                </div>
              </div>
              <button onClick={closeAll} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aaa', padding: '4px' }}>
                <X size={20} />
              </button>
            </div>

            <div className="user-detail-grid">
              <div className="detail-item">
                <label>ID</label>
                <span>{selectedUser.id}</span>
              </div>
              <div className="detail-item">
                <label>Số điện thoại</label>
                <span>{selectedUser.phone || '—'}</span>
              </div>
              <div className="detail-item">
                <label>Vai trò</label>
                <span className={`role-badge ${selectedUser.role}`}>
                  {selectedUser.role === 'admin' ? 'Quản trị' : 'Người dùng'}
                </span>
              </div>
              <div className="detail-item">
                <label>Trạng thái</label>
                <span className={`user-status ${selectedUser.status}`}>
                  <span className="dot" />
                  {selectedUser.status === 'active' ? 'Hoạt động' : 'Bị khóa'}
                </span>
              </div>
              <div className="detail-item">
                <label>Ngày tham gia</label>
                <span>{selectedUser.joinDate}</span>
              </div>
              <div className="detail-item">
                <label>Tổng đơn hàng</label>
                <span>{selectedUser.totalOrders}</span>
              </div>
              <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
                <label>Địa chỉ</label>
                <span>{selectedUser.address || '—'}</span>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-admin-secondary" onClick={closeAll}>Đóng</button>
              <button className="btn-admin-primary" onClick={() => { closeAll(); openEdit(selectedUser) }}>
                <Edit2 size={14} /> Chỉnh sửa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {showDeleteConfirm && selectedUser && (
        <div className="modal-overlay" onClick={closeAll}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="confirm-dialog">
              <div className="confirm-icon">
                <AlertTriangle size={28} />
              </div>
              <h2>Xác nhận xóa</h2>
              <p>Bạn có chắc chắn muốn xóa người dùng <strong>{selectedUser.name}</strong>?</p>
              <p>Hành động này không thể hoàn tác.</p>
              <div className="confirm-actions">
                <button className="btn-admin-secondary" onClick={closeAll}>Hủy</button>
                <button className="btn-admin-danger" onClick={handleDelete}>
                  <Trash2 size={14} /> Xóa
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

export default AdminUsers
