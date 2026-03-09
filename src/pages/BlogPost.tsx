
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getPostBySlug } from '../lib/posts';
import '../BlogPost.css';

const BlogPost = () => {
  
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="not-found">
        <h2>Post Not Found</h2>
        <p>The blog post you're looking for doesn't exist.</p>
        <Link to="/blog" className="btn btn-primary">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="blog-post">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>
      
      <h1 className="post-title">{post.title}</h1>
      
      <div className="post-meta">
        <span className="post-date">Published: {new Date(post.date).toLocaleDateString()}</span>
        <span className="post-author">By {post.author}</span>
      </div>
      
      <div 
        className="post-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      <div className="post-navigation">
        <Link to="/blog" className="btn btn-primary">
          View All Posts
        </Link>
      </div>
    </article>
  );
};

export default BlogPost;