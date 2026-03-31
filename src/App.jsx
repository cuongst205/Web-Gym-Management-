import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import ProductDetails from './pages/ProductDetails/ProductDetails'
import Cart from './pages/Cart/Cart'
import Login from './pages/Auth/Login'
import Signup from './pages/Auth/Signup'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Checkout from './pages/Checkout/Checkout'
import Search from './pages/Search/Search'
import Account from './pages/Account/Account'
import EditAccount from './pages/Account/EditAccount'

// Admin pages
import AdminDashboard from './admin/Dashboard/AdminDashboard'
import AdminProducts from './admin/Products/AdminProducts'
import AdminProductForm from './admin/Products/AdminProductForm'
import AdminOrders from './admin/Orders/AdminOrders'
import AdminOrderDetail from './admin/Orders/AdminOrderDetail'
import AdminProfile from './admin/Profile/AdminProfile'
import AdminUsers from './admin/Users/AdminUsers'

// Storefront wrapper
const StoreFront = ({ children }) => (
  <div className="app-container">
    <Header />
    <main style={{ minHeight: 'calc(100vh - 400px)' }}>
      {children}
    </main>
    <Footer />
  </div>
)

function App() {
  return (
    <Routes>
      {/* Admin routes — no header/footer */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/products" element={<AdminProducts />} />
      <Route path="/admin/products/new" element={<AdminProductForm />} />
      <Route path="/admin/products/:id/edit" element={<AdminProductForm />} />
      <Route path="/admin/orders" element={<AdminOrders />} />
      <Route path="/admin/orders/:id" element={<AdminOrderDetail />} />
      <Route path="/admin/profile" element={<AdminProfile />} />
      <Route path="/admin/users" element={<AdminUsers />} />

      {/* Storefront routes */}
      <Route path="/" element={<StoreFront><Home /></StoreFront>} />
      <Route path="/product/:id" element={<StoreFront><ProductDetails /></StoreFront>} />
      <Route path="/cart" element={<StoreFront><Cart /></StoreFront>} />
      <Route path="/login" element={<StoreFront><Login /></StoreFront>} />
      <Route path="/signup" element={<StoreFront><Signup /></StoreFront>} />
      <Route path="/about" element={<StoreFront><About /></StoreFront>} />
      <Route path="/contact" element={<StoreFront><Contact /></StoreFront>} />
      <Route path="/checkout" element={<StoreFront><Checkout /></StoreFront>} />
      <Route path="/search" element={<StoreFront><Search /></StoreFront>} />
      <Route path="/account" element={<StoreFront><Account /></StoreFront>} />
      <Route path="/account/edit" element={<StoreFront><EditAccount /></StoreFront>} />
    </Routes>
  )
}

export default App
