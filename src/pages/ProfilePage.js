import { useParams, useSearchParams, Outlet, Link } from 'react-router-dom';
import { useCurrentLocale } from '../components/LocaleWrapper';

export function ProfilePage() {
  const { username } = useParams();
  const currentLocale = useCurrentLocale();
  const [searchParams] = useSearchParams();
  
  const tab = searchParams.get('tab') || 'overview';

  // Mock user data
  const mockUsers = {
    'john-doe': {
      name: 'John Doe',
      email: 'john.doe@example.com',
      bio: 'Full-stack developer passionate about React and modern web technologies.',
      joined: '2023-01-15',
      posts: 42,
      followers: 156,
      following: 89
    },
    'jane-smith': {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      bio: 'UI/UX Designer and Frontend Developer. Love creating beautiful and functional user interfaces.',
      joined: '2023-03-20',
      posts: 28,
      followers: 203,
      following: 67
    }
  };

  const user = mockUsers[username];

  if (!user) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>User Not Found</h1>
        <p>The user "{username}" does not exist.</p>
        <Link 
          to={`/${currentLocale}`}
          style={{ 
            display: 'inline-block',
            padding: '10px 20px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            textDecoration: 'none',
            borderRadius: '5px'
          }}
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'posts', label: 'Posts' },
    { key: 'activity', label: 'Activity' },
    { key: 'settings', label: 'Settings' }
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Dynamic Route Info */}
      <div style={{ 
        padding: '15px', 
        backgroundColor: '#e3f2fd', 
        borderRadius: '8px', 
        marginBottom: '30px' 
      }}>
        <h3>Dynamic Route Information</h3>
        <p><strong>Route Pattern:</strong> /{currentLocale}/profile/:username</p>
        <p><strong>Current Username:</strong> {username}</p>
        <p><strong>Query Parameters:</strong> {window.location.search || 'None'}</p>
        <p><strong>Active Tab:</strong> {tab}</p>
      </div>

      {/* Profile Header */}
      <div style={{ 
        display: 'flex', 
        gap: '30px', 
        marginBottom: '30px',
        padding: '30px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ 
          width: '120px', 
          height: '120px', 
          backgroundColor: '#007bff', 
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '36px',
          fontWeight: 'bold'
        }}>
          {user.name.split(' ').map(n => n[0]).join('')}
        </div>
        
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: '0 0 10px 0' }}>{user.name}</h1>
          <p style={{ color: '#666', margin: '0 0 15px 0' }}>{user.email}</p>
          <p style={{ margin: '0 0 20px 0' }}>{user.bio}</p>
          
          <div style={{ display: 'flex', gap: '30px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{user.posts}</div>
              <div style={{ fontSize: '14px', color: '#666' }}>Posts</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{user.followers}</div>
              <div style={{ fontSize: '14px', color: '#666' }}>Followers</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{user.following}</div>
              <div style={{ fontSize: '14px', color: '#666' }}>Following</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ 
        borderBottom: '1px solid #ddd', 
        marginBottom: '30px' 
      }}>
        <div style={{ display: 'flex', gap: '0' }}>
          {tabs.map(tabItem => (
            <Link
              key={tabItem.key}
              to={`/${currentLocale}/profile/${username}${tabItem.key !== 'overview' ? `?tab=${tabItem.key}` : ''}`}
              style={{ 
                padding: '15px 20px',
                textDecoration: 'none',
                color: tab === tabItem.key ? '#007bff' : '#666',
                borderBottom: tab === tabItem.key ? '2px solid #007bff' : '2px solid transparent',
                backgroundColor: tab === tabItem.key ? '#f8f9fa' : 'transparent'
              }}
            >
              {tabItem.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px' }}>
        {tab === 'overview' && (
          <div>
            <h3>Overview</h3>
            <p>Joined on {user.joined}</p>
            <p>This user has been active for {Math.floor((new Date() - new Date(user.joined)) / (1000 * 60 * 60 * 24))} days.</p>
            
            <h4>Search Parameters Demo</h4>
            <p>Try changing the tab to see how URL search parameters work:</p>
            <ul>
              <li>Overview: no parameters</li>
              <li>Posts: ?tab=posts</li>
              <li>Activity: ?tab=activity</li>
              <li>Settings: ?tab=settings</li>
            </ul>
          </div>
        )}
        
        {tab === 'posts' && (
          <div>
            <h3>Posts</h3>
            <p>Recent posts by {user.name}:</p>
            <div style={{ marginTop: '20px' }}>
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} style={{ 
                  padding: '15px', 
                  margin: '10px 0', 
                  border: '1px solid #ddd', 
                  borderRadius: '8px' 
                }}>
                  <h4>Sample Post {i + 1}</h4>
                  <p>This is a sample post content...</p>
                  <small style={{ color: '#666' }}>Published 2 days ago</small>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {tab === 'activity' && (
          <div>
            <h3>Activity</h3>
            <p>Recent activity from {user.name}:</p>
            <div style={{ marginTop: '20px' }}>
              {['Liked a post', 'Commented on article', 'Followed new user', 'Published new post', 'Updated profile'].map((activity, i) => (
                <div key={i} style={{ 
                  padding: '10px', 
                  margin: '5px 0', 
                  backgroundColor: '#f8f9fa',
                  borderRadius: '4px' 
                }}>
                  <span>{activity}</span>
                  <small style={{ color: '#666', marginLeft: '10px' }}>
                    {i + 1} hours ago
                  </small>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {tab === 'settings' && (
          <div>
            <h3>Settings</h3>
            <p>Profile settings for {user.name}:</p>
            <div style={{ marginTop: '20px' }}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Display Name:</label>
                <input 
                  type="text" 
                  value={user.name} 
                  readOnly
                  style={{ padding: '8px', width: '300px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
                <input 
                  type="email" 
                  value={user.email} 
                  readOnly
                  style={{ padding: '8px', width: '300px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Bio:</label>
                <textarea 
                  value={user.bio} 
                  readOnly
                  rows={3}
                  style={{ padding: '8px', width: '300px', border: '1px solid #ddd', borderRadius: '4px', resize: 'vertical' }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Nested Routes Demo */}
      <Outlet />
    </div>
  );
}
