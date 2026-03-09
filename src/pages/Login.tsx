
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../Login.css';

const Login = () => {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogin = () => {
    login();
    navigate('/admin');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Log in to access the admin dashboard</p>
        
        <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              placeholder="demo@example.com"
              defaultValue="demo@example.com"
              readOnly
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="••••••••"
              defaultValue="password"
              readOnly
            />
          </div>
          
          <button type="submit" className="btn btn-primary login-btn">
            Log In
          </button>
        </form>
        
        <p className="demo-note">
          This is a demo app. Click the button to log in.
        </p>
      </div>
    </div>
  );
};

export default Login;