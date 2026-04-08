import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import AdminLayout from '../AdminLayout'
import { formatPrice } from '../mockData'
import { fetchApi } from '../../api/apiClient'
import '../AdminLayout.css'

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const perPage = 5
  const totalPages = Math.ceil(products.length / perPage)
  const paginated = products.slice((currentPage - 1) * perPage, currentPage * perPage)

  const fetchProducts = async () => {
    try {
      const data = await fetchApi('/products')
      setProducts(data.map(p => ({
        id: p.productId,
        name: p.productName,
        image: p.thumbnail || '',
        stock: p.stockQuantity,
        price: p.price
      })))
    } catch (error) {
      console.error('Lỗi khi tải danh sách sản phẩm:', error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      try {
        await fetchApi(`/products/${id}`, { method: 'DELETE' })
        await fetchProducts()
      } catch (error) {
        alert('Lỗi khi xóa sản phẩm: ' + error.message)
      }
    }
  }

  return (
    <AdminLayout>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Danh sách dụng cụ tập gym</h1>
        <Link to="/admin/products/new" className="btn-admin-primary">
          <Plus size={16} /> Thêm sản phẩm mới
        </Link>
      </div>

      <div style={{ padding: '0 1.5rem 1.5rem' }}>
        <div className="admin-card">
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--admin-text)' }}>
            Danh sách dụng cụ tập gym
          </h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Mã sản phẩm</th>
                  <th>Ảnh</th>
                  <th>Tên sản phẩm</th>
                  <th>Số lượng tồn kho</th>
                  <th>Giá bán</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(p => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      <img src={p.image} alt={p.name}
                        style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />
                    </td>
                    <td>{p.name}</td>
                    <td>{p.stock}</td>
                    <td style={{ color: 'var(--admin-accent)', fontWeight: 600 }}>{formatPrice(p.price)}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`/admin/products/${p.id}/edit`} className="btn-admin-edit">
                          <Pencil size={14} /> Sửa
                        </Link>
                        <button className="btn-admin-danger" onClick={() => handleDelete(p.id)}>
                          <Trash2 size={14} /> Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button className="page-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}>‹ Previous</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
              <button key={n} className={`page-btn ${n === currentPage ? 'active' : ''}`}
                onClick={() => setCurrentPage(n)}>{n}</button>
            ))}
            <button className="page-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}>Next ›</button>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminProducts
