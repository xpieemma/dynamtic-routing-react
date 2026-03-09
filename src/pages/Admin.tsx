import React from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts} from '../lib/posts';
import type { Post } from '../lib/posts';
import '../Admin.css';

const Admin: React.FC = () => {
  const posts: Post[] = getAllPosts();

  return (
    <div className="admin-dashboard">
      <h1 className="dashboard-title">Admin Dashboard</h1>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Posts</h3>
          <p className="stat-number">{posts.length}</p>
        </div>
        <div className="stat-card">
          <h3>Published</h3>
          <p className="stat-number">{posts.length}</p>
        </div>
        <div className="stat-card">
          <h3>Authors</h3>
          <p className="stat-number">3</p>
        </div>
      </div>

      <div className="recent-posts">
        <h2>Recent Posts</h2>
        <div className="post-list">
          {posts.map((post: Post) => (
            <div key={post.id} className="post-item">
              <div className="post-info">
                <h3>{post.title}</h3>
                <p>
                  By {post.author} • {new Date(post.date).toLocaleDateString()}
                </p>
              </div>
              <div className="post-actions">
                <Link to={`/blog/${post.slug}`} className="btn btn-primary">
                  View
                </Link>
                <button className="btn btn-edit">Edit</button>
                <button className="btn btn-delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;