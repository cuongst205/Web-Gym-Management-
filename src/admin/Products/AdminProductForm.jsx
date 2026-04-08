import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Upload } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { fetchApi } from '../../api/apiClient'
import '../AdminLayout.css'
import './AdminProductForm.css'

const AdminProductForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    sku: '',
    categoryId: '',
    price: '',
    stock: '',
    description: '',
    thumbnail: '',
  })
  const [preview, setPreview] = useState(null)

  // Fetch categories from API
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchApi('/categories')
        setCategories(data)
      } catch (error) {
        console.error('Lỗi khi tải danh mục:', error)
      }
    }
    loadCategories()
  }, [])

  // If editing, fetch product data from API
  useEffect(() => {
    if (isEdit) {
      const loadProduct = async () => {
        try {
          const p = await fetchApi(`/products/${id}`)
          setForm({
            name: p.productName || '',
            sku: p.sku || '',
            categoryId: p.category ? String(p.category.categoryId) : '',
            price: p.price || '',
            stock: p.stockQuantity || '',
            description: p.description || '',
            thumbnail: p.thumbnail || '',
          })
          if (p.thumbnail) setPreview(p.thumbnail)
        } catch (error) {
          console.error('Lỗi khi tải sản phẩm:', error)
          alert('Không tìm thấy sản phẩm!')
          navigate('/admin/products')
        }
      }
      loadProduct()
    }
  }, [id, isEdit, navigate])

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

  const handleThumbnailUrl = (e) => {
    setForm({ ...form, thumbnail: e.target.value })
    if (e.target.value) setPreview(e.target.value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      productName: form.name,
      sku: form.sku,
      price: Number(form.price),
      stockQuantity: Number(form.stock),
      thumbnail: form.thumbnail,
      description: form.description,
      category: form.categoryId ? { categoryId: Number(form.categoryId) } : null,
    }

    try {
      if (isEdit) {
        await fetchApi(`/products/${id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
        alert('Đã cập nhật sản phẩm thành công!')
      } else {
        await fetchApi('/products', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
        alert('Đã thêm sản phẩm mới thành công!')
      }
      navigate('/admin/products')
    } catch (error) {
      alert('Lỗi: ' + error.message)
    } finally {
      setLoading(false)
    }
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
                <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
                  <option value="">Chọn danh mục</option>
                  {categories.map(c => (
                    <option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>
                  ))}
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
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label>URL hình ảnh</label>
              <input name="thumbnail" value={form.thumbnail} onChange={handleThumbnailUrl}
                placeholder="Nhập URL hình ảnh sản phẩm" />
            </div>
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
                  <span>Hoặc nhập URL hình ảnh ở trên</span>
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
            <button type="submit" className="btn-admin-primary" disabled={loading}>
              {loading ? 'Đang lưu...' : 'Lưu sản phẩm'}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

export default AdminProductForm
