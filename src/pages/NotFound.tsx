import React from 'react';
import { Link } from 'react-router-dom';
import '../NotFound.css';

const NotFound: React.FC = () => {
  return (
    <div className="not-found-page">
      <h1 className="error-code">404</h1>
      <h2 className="error-title">Page Not Found</h2>
      <p className="error-message">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;