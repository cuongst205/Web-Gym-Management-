// Mock data dùng chung cho toàn bộ admin
export const MOCK_PRODUCTS = [
  { id: 'SP001', name: 'Tạ tay 5kg', sku: 'SP001', category: 'Ta', price: 250000, stock: 120, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=80&h=80', description: 'Tạ tay cao su 5kg chống trơn trượt' },
  { id: 'SP002', name: 'Thảm Yoga cao cấp', sku: 'SP002', category: 'Yoga', price: 300000, stock: 95, image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80&w=80&h=80', description: 'Thảm Yoga cao cấp chống trượt 6mm' },
  { id: 'SP003', name: 'Máy chạy bộ đa năng', sku: 'SP003', category: 'May', price: 12000000, stock: 70, image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=80&h=80', description: 'Máy chạy bộ đa năng gập được' },
  { id: 'SP004', name: 'Dây kháng lực tập gym', sku: 'SP004', category: 'Day', price: 150000, stock: 150, image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-dHb44_cHM-citGjcVZyx6ujlKw0iVbfFBjyfspgKGd0yHmlAxdqjz4GwmSziU9ea4On6jBLylFkDsueuwfZ1BETuzR76RE2Hu6pTMz06jV0rh69vZKZGHg', description: 'Bộ dây kháng lực 5 cấp độ' },
  { id: 'SP005', name: 'Bóng tập Yoga', sku: 'SP005', category: 'Yoga', price: 200000, stock: 80, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=80&h=80', description: 'Bóng tập Yoga chống nổ đường kính 65cm' },
]

export const MOCK_ORDERS = [
  {
    id: 'ORD-9921', customer: 'Nguyễn Văn A', date: '2023-10-26', total: 2100000, status: 'Đang giao', items: [
      { name: 'Áo thun thể thao Dry-Fit', qty: 2, price: 350000, image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=80&h=80' },
      { name: 'Quần short tập gym co giãn', qty: 1, price: 450000, image: 'https://gympassion.vn/upload/store/2023-09/quan-short-tap-gym-nam-z265.jpg' },
      { name: 'Giày chạy bộ chuyên nghiệp', qty: 1, price: 950000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=80&h=80' },
    ]
  },
  {
    id: 'ORD-9922', customer: 'Trần Thị B', date: '2023-10-25', total: 1200000, status: 'Đang giao', items: [
      { name: 'Thảm Yoga cao cấp', qty: 2, price: 300000, image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80&w=80&h=80' },
      { name: 'Bóng tập Yoga', qty: 3, price: 200000, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=80&h=80' },
    ]
  },
  {
    id: 'ORD-9923', customer: 'Lê Văn C', date: '2023-10-24', total: 750000, status: 'Đã hoàn thành', items: [
      { name: 'Tạ tay 5kg', qty: 3, price: 250000, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=80&h=80' },
    ]
  },
  {
    id: 'ORD-9924', customer: 'Phạm Thị D', date: '2023-10-23', total: 300000, status: 'Đã hủy', items: [
      { name: 'Dây kháng lực tập gym', qty: 2, price: 150000, image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-dHb44_cHM-citGjcVZyx6ujlKw0iVbfFBjyfspgKGd0yHmlAxdqjz4GwmSziU9ea4On6jBLylFkDsueuwfZ1BETuzR76RE2Hu6pTMz06jV0rh69vZKZGHg' },
    ]
  },
  {
    id: 'ORD-9925', customer: 'Hoàng Văn E', date: '2023-10-22', total: 900000, status: 'Chờ xử lý', items: [
      { name: 'Thảm Yoga cao cấp', qty: 3, price: 300000, image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80&w=80&h=80' },
    ]
  },
  {
    id: 'ORD-9926', customer: 'Đặng Thị F', date: '2023-10-21', total: 2100000, status: 'Đang giao', items: [
      { name: 'Máy chạy bộ đa năng', qty: 1, price: 12000000, image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=80&h=80' },
    ]
  },
  {
    id: 'ORD-9927', customer: 'Vũ Văn G', date: '2023-10-20', total: 450000, status: 'Đã hoàn thành', items: [
      { name: 'Dây kháng lực tập gym', qty: 3, price: 150000, image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-dHb44_cHM-citGjcVZyx6ujlKw0iVbfFBjyfspgKGd0yHmlAxdqjz4GwmSziU9ea4On6jBLylFkDsueuwfZ1BETuzR76RE2Hu6pTMz06jV0rh69vZKZGHg' },
    ]
  },
]

export const BEST_SELLERS = [
  { id: 'SP001', name: 'Tạ tay 5kg', price: 250000, sold: 120, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=50&h=50' },
  { id: 'SP002', name: 'Thảm Yoga cao cấp', price: 300000, sold: 95, image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80&w=50&h=50' },
  { id: 'SP003', name: 'Máy chạy bộ đa năng', price: 12000000, sold: 70, image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=50&h=50' },
  { id: 'SP004', name: 'Dây kháng lực tập gym', price: 150000, sold: 150, image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-dHb44_cHM-citGjcVZyx6ujlKw0iVbfFBjyfspgKGd0yHmlAxdqjz4GwmSziU9ea4On6jBLylFkDsueuwfZ1BETuzR76RE2Hu6pTMz06jV0rh69vZKZGHg' },
  { id: 'SP005', name: 'Bóng tập Yoga', price: 200000, sold: 80, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=50&h=50' },
]

export const MONTHLY_REVENUE = [
  { month: 'Th1', value: 320000000 },
  { month: 'Th2', value: 350000000 },
  { month: 'Th3', value: 370000000 },
  { month: 'Th4', value: 390000000 },
  { month: 'Th5', value: 410000000 },
  { month: 'Th6', value: 430000000 },
  { month: 'Th7', value: 450000000 },
]

export const ADMIN_CREDENTIALS = { email: 'admin@gmail.com', password: 'admin' }

export const formatPrice = (price) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)

export const STATUS_COLORS = {
  'Chờ xử lý': '#F5A623',
  'Đang giao': '#4A90E2',
  'Đã hoàn thành': '#27AE60',
  'Đã hủy': '#DB4444',
}

export const MOCK_USERS = [
  {
    id: 'U001',
    email: 'cuongst205@gmail.com',
    phone: '0901234567',
    password: 'password',
    name: 'Quốc Cường',
    address: 'Triều Khúc, Thanh Liệt, Hà Nội',
  },
  {
    id: 'U002',
    email: 'khachhang@gmail.com',
    phone: '0987654321',
    password: 'password',
    name: 'Nguyễn Văn A',
    address: '123 Đường ABC, Quận 1, TP.HCM',
  }
]

