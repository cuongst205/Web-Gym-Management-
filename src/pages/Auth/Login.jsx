import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Auth.css'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Vui lòng nhập đầy đủ email và mật khẩu.')
      return
    }

    setLoading(true)
    try {
      const data = await login(email, password)
      if (data.role === 'ADMIN') {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } catch (err) {
      setError(err.message || 'Email/Số điện thoại hoặc mật khẩu không đúng.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container container">
      <div className="auth-image">
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600&h=600" alt="Gym" />
      </div>
      <div className="auth-form-container">
        <h2>Log in to GYM SHOP</h2>
        <p>Enter your details below</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Email hoặc số điện thoại"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          {error && <p style={{ color: '#DB4444', fontSize: '0.875rem', marginTop: -8 }}>{error}</p>}

          <div className="auth-actions">
            <button className="btn btn-primary login-btn" type="submit" disabled={loading}>
              {loading ? 'Đang đăng nhập...' : 'Log In'}
            </button>
            <a href="#" className="forgot-password">Forget Password?</a>
          </div>
        </form>

        <p className="auth-switch">Don't have an account? <Link to="/signup">Sign Up</Link></p>

      </div>
    </div>
  )
}

export default Login
