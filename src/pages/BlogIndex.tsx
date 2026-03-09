
import { Link } from 'react-router-dom';
import { getAllPosts } from '../lib/posts';
import '../BlogIndex.css';

const BlogIndex = () => {
  const posts = getAllPosts();

  return (
    <div className="blog-index">
      <h1 className="page-title">Latest Blog Posts</h1>
      <div className="posts-grid">
        {posts.map(post => (
          <article key={post.id} className="post-card">
            <h2 className="post-title">
              <Link to={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <div className="post-meta">
              <span className="post-date">{new Date(post.date).toLocaleDateString()}</span>
              <span className="post-author">By {post.author}</span>
            </div>
            <p className="post-excerpt">{post.excerpt}</p>
            <Link to={`/blog/${post.slug}`} className="read-more">
              Read More →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogIndex;