import { Link } from 'react-router-dom'
import './Auth.css'

const Signup = () => {
  return (
    <div className="auth-container container">
      <div className="auth-image">
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600&h=600" alt="Gym" />
      </div>
      <div className="auth-form-container">
        <h2>Create an account</h2>
        <p>Enter your details below</p>
        
        <form className="auth-form">
          <input type="text" placeholder="Name" />
          <input type="text" placeholder="Email or Phone Number" />
          <input type="password" placeholder="Password" />
          
          <div className="auth-actions" style={{ flexDirection: 'column', gap: '1rem' }}>
            <button className="btn btn-primary" style={{ width: '100%' }}>Create Account</button>
            <button className="btn btn-outline" style={{ width: '100%' }}>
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
