import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../Navbar.css';

const Navbar: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <img
            src="/blog-logo-.svg"
            alt="Blog Logo"
            className="logo-img"
          />
          <span>ps.Blog</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/blog" className="nav-link">
            Blog
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/admin" className="nav-link">
                Admin
              </Link>
              <button
                onClick={handleLogout}
                className="nav-link btn-logout"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link btn-login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;