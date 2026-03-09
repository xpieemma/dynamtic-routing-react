import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import '../Layout.css';

const Layout: React.FC = () => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 ps.Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;