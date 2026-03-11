import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import './Search.css'

const ALL_PRODUCTS = [
  { id: 1, name: 'Ghế massage toàn thân', price: '15.000.000', oldPrice: '18.000.000', discount: 15, image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=300&h=300', rating: 5 },
  { id: 2, name: 'Ghế Massage cao cấp', price: '19.600.000', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=300&h=300', rating: 4 },
  { id: 3, name: 'Ghế Massage mini', price: '5.500.000', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=300&h=300', rating: 4 },
  { id: 4, name: 'Ghế Massage văn phòng', price: '7.500.000', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=300&h=300', rating: 5 },
  { id: 5, name: 'Máy chạy bộ đa năng', price: '12.000.000', oldPrice: '15.000.000', discount: 35, image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=300&h=300', rating: 5, reviews: 65 },
  { id: 6, name: 'Máy chạy bộ gấp gọn', price: '8.500.000', image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=300&h=300', rating: 5, reviews: 65 },
  { id: 7, name: 'Tạ Dumbell 10 KG', price: '300.000', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=300&h=300', rating: 4 },
  { id: 8, name: 'Dây kháng lực tập gym', price: '150.000', image: 'https://images.unsplash.com/photo-1598266663412-fbfb41a998bb?auto=format&fit=crop&q=80&w=300&h=300', rating: 4, isNew: true },
]

const Search = () => {
  const [searchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const query = searchParams.get('q') || ''
  const title = category || query || 'Tất cả sản phẩm'

  return (
    <div className="search-page container">
      <div className="breadcrumb">
        Trang chủ / <span className="active">{title}</span>
      </div>

      <h2 className="search-title">{title}</h2>

      <div className="search-results-grid">
        {ALL_PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Search
