import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Auth.css'

const Signup = () => {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!name || !email || !password) {
      setError('Vui lòng nhập đầy đủ thông tin.')
      return
    }

    setLoading(true)
    try {
      await register(name, email, password, phone)
      alert('Đăng ký thành công! Vui lòng đăng nhập.')
      navigate('/login')
    } catch (err) {
      setError(err.message || 'Đăng ký thất bại. Vui lòng thử lại.')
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
        <h2>Create an account</h2>
        <p>Enter your details below</p>
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          
          {error && <p style={{ color: '#DB4444', fontSize: '0.875rem', marginTop: -8 }}>{error}</p>}

          <div className="auth-actions" style={{ flexDirection: 'column', gap: '1rem' }}>
            <button className="btn btn-primary" style={{ width: '100%' }} type="submit" disabled={loading}>
              {loading ? 'Đang đăng ký...' : 'Create Account'}
            </button>
            <button className="btn btn-outline" style={{ width: '100%' }} type="button">
              <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: 20, marginRight: 10 }} />
              Sign up with Google
            </button>
          </div>
        </form>
        <p className="auth-switch">Already have account? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  )
}

export default Signup
