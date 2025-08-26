import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCurrentLocale } from '../components/LocaleWrapper';

export function BlogPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const currentLocale = useCurrentLocale();

  // Mock blog data
  const mockPosts = {
    'react-router-test': {
      title: 'React Router DOM Testing',
      content: 'This is a comprehensive test of React Router DOM capabilities including dynamic routing, parameter handling, and nested routes.',
      author: 'John Doe',
      date: '2024-01-15',
      tags: ['react', 'routing', 'spa']
    },
    'react-router-basics': {
      title: 'React Router Basics',
      content: 'Learn the fundamentals of React Router DOM and how to implement client-side routing in your React applications.',
      author: 'Jane Smith',
      date: '2024-01-10',
      tags: ['react', 'tutorial', 'basics']
    }
  };

  const post = mockPosts[slug];

  if (!post) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Blog Post Not Found</h1>
        <p>The blog post "{slug}" does not exist.</p>
        <button 
          onClick={() => navigate(`/${currentLocale}/archive`)}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Back to Archive
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '20px', fontSize: '14px' }}>
        <Link to={`/${currentLocale}`} style={{ color: '#007bff', textDecoration: 'none' }}>
          {t('navigation.home')}
        </Link>
        {' > '}
        <Link to={`/${currentLocale}/archive`} style={{ color: '#007bff', textDecoration: 'none' }}>
          {t('navigation.archive')}
        </Link>
        {' > '}
        <span>{post.title}</span>
      </nav>

      {/* Dynamic Route Info */}
      <div style={{ 
        padding: '15px', 
        backgroundColor: '#e3f2fd', 
        borderRadius: '8px', 
        marginBottom: '30px' 
      }}>
        <h3>Dynamic Route Information</h3>
        <p><strong>Route Pattern:</strong> /{currentLocale}/blog/:slug</p>
        <p><strong>Current Slug:</strong> {slug}</p>
        <p><strong>Full Path:</strong> {window.location.pathname}</p>
      </div>

      {/* Blog Post Content */}
      <article>
        <header style={{ marginBottom: '30px' }}>
          <h1 style={{ marginBottom: '10px' }}>{post.title}</h1>
          <div style={{ color: '#666', fontSize: '14px' }}>
            <p>By {post.author} • {post.date}</p>
            <div style={{ marginTop: '10px' }}>
              {post.tags.map(tag => (
                <span 
                  key={tag}
                  style={{ 
                    display: 'inline-block',
                    padding: '4px 8px',
                    backgroundColor: '#f8f9fa',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginRight: '8px',
                    fontSize: '12px'
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div style={{ lineHeight: '1.6', fontSize: '16px' }}>
          <p>{post.content}</p>
          
          <h3>Route Features Demonstrated:</h3>
          <ul>
            <li><strong>Dynamic Segments:</strong> The ":slug" parameter captures the blog post identifier</li>
            <li><strong>Parameter Access:</strong> useParams() hook provides access to route parameters</li>
            <li><strong>Conditional Rendering:</strong> 404 handling when post doesn't exist</li>
            <li><strong>Programmatic Navigation:</strong> useNavigate() for redirects</li>
            <li><strong>Nested Routing Context:</strong> Maintaining locale context in nested routes</li>
          </ul>
        </div>
      </article>

      {/* Navigation */}
      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        borderTop: '1px solid #eee',
        display: 'flex',
        gap: '15px'
      }}>
        <button 
          onClick={() => navigate(`/${currentLocale}/archive`)}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#6c757d', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ← Back to Archive
        </button>
        
        <button 
          onClick={() => navigate(`/${currentLocale}/blog/react-router-basics`)}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#28a745', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Next Article →
        </button>
      </div>
    </div>
  );
}
