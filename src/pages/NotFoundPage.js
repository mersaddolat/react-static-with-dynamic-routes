import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCurrentLocale } from '../components/LocaleWrapper';

export function NotFoundPage() {
  const { t } = useTranslation();
  const currentLocale = useCurrentLocale();
  const location = useLocation();

  return (
    <div style={{ 
      padding: '60px 20px', 
      textAlign: 'center',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <div style={{ 
        fontSize: '120px', 
        fontWeight: 'bold', 
        color: '#dc3545',
        marginBottom: '20px',
        lineHeight: '1'
      }}>
        404
      </div>
      
      <h1 style={{ marginBottom: '15px' }}>{t('pages.notFound.title')}</h1>
      <p style={{ 
        fontSize: '18px', 
        color: '#666', 
        marginBottom: '30px' 
      }}>
        {t('pages.notFound.description')}
      </p>

      {/* Catch-all Route Info */}
      <div style={{ 
        padding: '20px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '8px', 
        marginBottom: '30px',
        textAlign: 'left'
      }}>
        <h3>Catch-all Route Information</h3>
        <p><strong>Route Pattern:</strong> * (catches all unmatched routes)</p>
        <p><strong>Attempted Path:</strong> {location.pathname}</p>
        <p><strong>Current Locale:</strong> {currentLocale}</p>
        <p><strong>Search Parameters:</strong> {location.search || 'None'}</p>
        <p><strong>Hash:</strong> {location.hash || 'None'}</p>
        
        <div style={{ marginTop: '15px' }}>
          <h4>How Catch-all Routes Work:</h4>
          <ul style={{ lineHeight: '1.6' }}>
            <li>The "*" path catches any route that doesn't match other defined routes</li>
            <li>It's placed last in the route configuration to act as a fallback</li>
            <li>Useful for 404 pages, custom error handling, and redirect logic</li>
            <li>Can access the full location object to analyze the attempted route</li>
          </ul>
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        gap: '15px', 
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <Link 
          to={`/${currentLocale}`}
          style={{ 
            display: 'inline-block',
            padding: '12px 24px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: '500'
          }}
        >
          ← Back to Home
        </Link>
        
        <Link 
          to={`/${currentLocale}/archive`}
          style={{ 
            display: 'inline-block',
            padding: '12px 24px', 
            backgroundColor: '#28a745', 
            color: 'white', 
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: '500'
          }}
        >
          Browse Archive
        </Link>
        
        <button 
          onClick={() => window.history.back()}
          style={{ 
            padding: '12px 24px', 
            backgroundColor: '#6c757d', 
            color: 'white', 
            border: 'none',
            borderRadius: '6px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          ← Go Back
        </button>
      </div>

      {/* Suggested Routes */}
      <div style={{ 
        marginTop: '40px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h3>Popular Pages</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginTop: '15px'
        }}>
          <Link 
            to={`/${currentLocale}/archive`}
            style={{ 
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              textDecoration: 'none',
              color: '#333',
              backgroundColor: '#f8f9fa'
            }}
          >
            <h4 style={{ margin: '0 0 8px 0' }}>Archive</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              Browse our content archive
            </p>
          </Link>
          
          <Link 
            to={`/${currentLocale}/blog/react-router-test`}
            style={{ 
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              textDecoration: 'none',
              color: '#333',
              backgroundColor: '#f8f9fa'
            }}
          >
            <h4 style={{ margin: '0 0 8px 0' }}>Blog</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              Read our latest articles
            </p>
          </Link>
          
          <Link 
            to={`/${currentLocale}/profile/john-doe`}
            style={{ 
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              textDecoration: 'none',
              color: '#333',
              backgroundColor: '#f8f9fa'
            }}
          >
            <h4 style={{ margin: '0 0 8px 0' }}>Profile</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              View user profiles
            </p>
          </Link>
          
          <Link 
            to={`/${currentLocale}/settings`}
            style={{ 
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              textDecoration: 'none',
              color: '#333',
              backgroundColor: '#f8f9fa'
            }}
          >
            <h4 style={{ margin: '0 0 8px 0' }}>Settings</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              Manage your preferences
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
