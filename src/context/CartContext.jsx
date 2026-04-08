import { createContext, useContext, useState, useCallback } from 'react'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const { user, isLoggedIn } = useAuth()
  const [items, setItems] = useState([])

  // Thêm sản phẩm vào giỏ hàng (cần đăng nhập)
  const addToCart = useCallback((product, quantity = 1) => {
    if (!isLoggedIn()) {
      throw new Error('LOGIN_REQUIRED')
    }

    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.productId === product.productId)
      if (existingIndex >= 0) {
        const updated = [...prev]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        }
        return updated
      }
      return [...prev, {
        productId: product.productId,
        productName: product.productName,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity,
        stockQuantity: product.stockQuantity,
      }]
    })
  }, [isLoggedIn])

  // Cập nhật số lượng
  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setItems(prev => prev.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    ))
  }, [])

  // Xóa sản phẩm khỏi giỏ
  const removeFromCart = useCallback((productId) => {
    setItems(prev => prev.filter(item => item.productId !== productId))
  }, [])

  // Xóa toàn bộ giỏ
  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  // Tổng số sản phẩm
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  // Tổng tiền
  const totalAmount = items.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0)

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      totalAmount,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
