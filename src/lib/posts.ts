export interface Post {
    id: number;
    slug: string;
    title: string;
    content: string;
    excerpt: string;
    date: string; // could use Date if parsing
    author: string;
  }
  
  export const posts: Post[] = [
    {
      id: 1,
      slug: 'getting-started-with-react-router',
      title: 'Getting Started with React Router v6',
      content: `
        <h2>Introduction to React Router</h2>
        <p>React Router is a powerful routing library for React applications. It enables navigation between different components, maintains UI state, and provides dynamic routing capabilities.</p>
        
        <h3>Key Concepts</h3>
        <ul>
          <li><strong>BrowserRouter:</strong> The router implementation for web applications</li>
          <li><strong>Routes and Route:</strong> Define the mapping between URLs and components</li>
          <li><strong>Link:</strong> Navigation component for client-side routing</li>
        </ul>
        
        <p>In this tutorial, we'll explore how to implement dynamic routing in your React applications.</p>
      `,
      excerpt: 'Learn the fundamentals of React Router and how to implement dynamic routing in your applications.',
      date: '2024-01-15',
      author: 'John Doe'
    },
    {
      id: 2,
      slug: 'mastering-react-hooks',
      title: 'Mastering React Hooks: A Complete Guide',
      content: `
        <h2>Understanding React Hooks</h2>
        <p>React Hooks revolutionized how we write React components. They allow us to use state and other React features in functional components.</p>
        
        <h3>Essential Hooks</h3>
        <ul>
          <li><strong>useState:</strong> Manage component state</li>
          <li><strong>useEffect:</strong> Handle side effects</li>
          <li><strong>useContext:</strong> Consume context values</li>
          <li><strong>useParams:</strong> Access route parameters</li>
        </ul>
        
        <p>This comprehensive guide will help you master the most important React Hooks.</p>
      `,
      excerpt: 'Deep dive into React Hooks and learn how to build more efficient and maintainable components.',
      date: '2024-01-20',
      author: 'Jane Smith'
    },
    {
      id: 3,
      slug: 'building-secure-applications',
      title: 'Building Secure React Applications',
      content: `
        <h2>Security Best Practices</h2>
        <p>Security is crucial in modern web applications. Learn how to protect your React apps from common vulnerabilities.</p>
        
        <h3>Key Security Measures</h3>
        <ul>
          <li>Implement proper authentication and authorization</li>
          <li>Protect routes from unauthorized access</li>
          <li>Sanitize user input to prevent XSS attacks</li>
          <li>Use HTTPS in production</li>
        </ul>
        
        <p>Follow these best practices to build more secure React applications.</p>
      `,
      excerpt: 'Essential security practices every React developer should know to build robust applications.',
      date: '2024-01-25',
      author: 'Mike Johnson'
    }
  ];
  
  // Helper function to get a post by slug
  export const getPostBySlug = (slug: string): Post | undefined => {
    return posts.find(post => post.slug === slug);
  };
  
  // Helper function to get all posts
  export const getAllPosts = (): Post[] => {
    return posts;
  };