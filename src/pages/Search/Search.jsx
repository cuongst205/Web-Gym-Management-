import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import { fetchApi } from '../../api/apiClient'
import './Search.css'

const Search = () => {
  const [searchParams] = useSearchParams()
  const categoryId = searchParams.get('categoryId')
  const category = searchParams.get('category') || ''
  const query = searchParams.get('q') || ''
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const title = category || query || 'Tất cả sản phẩm'

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)
      try {
        let endpoint = '/products'
        const params = []
        if (categoryId) params.push(`categoryId=${categoryId}`)
        if (query) params.push(`keyword=${encodeURIComponent(query)}`)
        if (category && !categoryId) params.push(`keyword=${encodeURIComponent(category)}`)
        if (params.length > 0) endpoint += '?' + params.join('&')

        const data = await fetchApi(endpoint)
        setProducts(data)
      } catch (err) {
        console.error('Lỗi tìm kiếm:', err)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [categoryId, category, query])

  const formatPrice = (price) => {
    return Number(price).toLocaleString('vi-VN')
  }

  return (
    <div className="search-page container">
      <div className="breadcrumb">
        Trang chủ / <span className="active">{title}</span>
      </div>

      <h2 className="search-title">{title}</h2>

      {loading ? (
        <p style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Đang tìm kiếm...</p>
      ) : products.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Không tìm thấy sản phẩm nào.</p>
      ) : (
        <div className="search-results-grid">
          {products.map(product => (
            <ProductCard
              key={product.productId}
              id={product.productId}
              name={product.productName}
              price={formatPrice(product.price)}
              image={product.thumbnail}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Search
