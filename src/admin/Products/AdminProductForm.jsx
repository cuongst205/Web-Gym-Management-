import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Upload } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { MOCK_PRODUCTS } from '../mockData'
import '../AdminLayout.css'
import './AdminProductForm.css'

const CATEGORIES = ['Tạ', 'Yoga', 'Máy tập', 'Phụ kiện', 'Quần áo', 'Khác']

const AdminProductForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const existing = MOCK_PRODUCTS.find(p => p.id === id)

  const [form, setForm] = useState({
    name: existing?.name || '',
    sku: existing?.id || '',
    category: existing?.category || '',
    price: existing?.price || '',
    stock: existing?.stock || '',
    description: existing?.description || '',
  })
  const [preview, setPreview] = useState(existing?.image || null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(isEdit ? 'Đã cập nhật sản phẩm!' : 'Đã thêm sản phẩm mới!')
    navigate('/admin/products')
  }

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <h1>{isEdit ? 'Sửa sản phẩm' : 'Thêm dụng cụ tập mới'}</h1>
      </div>

      <div style={{ padding: '0 1.5rem 2rem' }}>
        <form className="product-form" onSubmit={handleSubmit}>

          {/* Basic Info */}
          <div className="admin-card form-section">
            <h3 className="form-section-title">Thông tin cơ bản</h3>
            <div className="form-grid-2">
              <div className="form-group">
                <label>Tên sản phẩm</label>
                <input name="name" value={form.name} onChange={handleChange}
                  placeholder="Nhập tên sản phẩm" required />
              </div>
              <div className="form-group">
                <label>Danh mục</label>
                <select name="category" value={form.category} onChange={handleChange} required>
                  <option value="">Chọn danh mục</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group" style={{ maxWidth: 300 }}>
              <label>Mã sản phẩm (SKU)</label>
              <input name="sku" value={form.sku} onChange={handleChange}
                placeholder="Nhập mã SKU" />
            </div>
          </div>

          {/* Price & Stock */}
          <div className="admin-card form-section price-section">
            <h3 className="form-section-title">Giá & Kho hàng</h3>
            <div className="form-grid-2">
              <div className="form-group">
                <label>Giá bán (VNĐ)</label>
                <input name="price" type="number" value={form.price} onChange={handleChange}
                  placeholder="Ví dụ: 250000" required />
              </div>
              <div className="form-group">
                <label>Số lượng nhập kho ban đầu</label>
                <input name="stock" type="number" value={form.stock} onChange={handleChange}
                  placeholder="Ví dụ: 100" required />
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="admin-card form-section">
            <h3 className="form-section-title">Hình ảnh</h3>
            <div
              className="image-upload-area"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => document.getElementById('img-input').click()}
            >
              {preview ? (
                <img src={preview} alt="preview" className="image-preview" />
              ) : (
                <>
                  <Upload size={32} color="#aaa" />
                  <p>Kéo & thả ảnh vào đây hoặc nhấp để tải lên</p>
                  <span>Tải ảnh sắc nét, tối đa 5 ảnh</span>
                </>
              )}
              <input id="img-input" type="file" accept="image/*" hidden onChange={handleImageChange} />
            </div>
          </div>

          {/* Description */}
          <div className="admin-card form-section">
            <h3 className="form-section-title">Mô tả chi tiết</h3>
            <div className="form-group">
              <textarea name="description" value={form.description} onChange={handleChange}
                placeholder="Nhập mô tả chi tiết sản phẩm..." rows={6} />
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" className="btn-admin-secondary"
              onClick={() => navigate('/admin/products')}>Hủy bỏ</button>
            <button type="submit" className="btn-admin-primary">Lưu sản phẩm</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

export default AdminProductForm
