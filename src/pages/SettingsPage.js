import { Link, Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCurrentLocale } from '../components/LocaleWrapper';

export function SettingsPage() {
  const { t } = useTranslation();
  const currentLocale = useCurrentLocale();
  const location = useLocation();

  const settingsSections = [
    { path: '', label: 'General', component: 'GeneralSettings' },
    { path: '/profile', label: 'Profile', component: 'ProfileSettings' },
    { path: '/security', label: 'Security', component: 'SecuritySettings' },
    { path: '/notifications', label: 'Notifications', component: 'NotificationSettings' },
    { path: '/privacy', label: 'Privacy', component: 'PrivacySettings' }
  ];

  const isActive = (path) => {
    const settingsPath = `/${currentLocale}/settings`;
    const fullPath = settingsPath + path;
    return location.pathname === fullPath;
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>{t('pages.settings.title')}</h1>
      <p>{t('pages.settings.description')}</p>

      {/* Nested Routing Info */}
      <div style={{ 
        padding: '15px', 
        backgroundColor: '#e3f2fd', 
        borderRadius: '8px', 
        marginBottom: '30px' 
      }}>
        <h3>Nested Routing Demonstration</h3>
        <p><strong>Base Route:</strong> /{currentLocale}/settings</p>
        <p><strong>Current Full Path:</strong> {location.pathname}</p>
        <p><strong>Nested Routes:</strong> /settings/profile, /settings/security, etc.</p>
        <p><strong>Layout Persistence:</strong> Navigation and header remain while content changes</p>
      </div>

      <div style={{ display: 'flex', gap: '30px' }}>
        {/* Settings Navigation */}
        <aside style={{ 
          width: '250px', 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          height: 'fit-content'
        }}>
          <h3 style={{ marginTop: 0 }}>Settings Menu</h3>
          <nav>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {settingsSections.map((section) => (
                <li key={section.path} style={{ marginBottom: '8px' }}>
                  <Link
                    to={`/${currentLocale}/settings${section.path}`}
                    style={{
                      display: 'block',
                      padding: '12px 16px',
                      textDecoration: 'none',
                      color: isActive(section.path) ? '#007bff' : '#333',
                      backgroundColor: isActive(section.path) ? '#f8f9fa' : 'transparent',
                      borderRadius: '6px',
                      border: isActive(section.path) ? '1px solid #007bff' : '1px solid transparent'
                    }}
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Settings Content */}
        <main style={{ 
          flex: 1, 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// Nested route components
export function GeneralSettings() {
  return (
    <div>
      <h2>General Settings</h2>
      <p>This is the default settings page showing general application settings.</p>
      
      <div style={{ marginTop: '20px' }}>
        <h4>Application Preferences</h4>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Theme:</label>
          <select style={{ padding: '8px', width: '200px' }}>
            <option>Light</option>
            <option>Dark</option>
            <option>Auto</option>
          </select>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Language:</label>
          <select style={{ padding: '8px', width: '200px' }}>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="checkbox" />
            Enable analytics
          </label>
        </div>
      </div>
    </div>
  );
}

export function ProfileSettings() {
  return (
    <div>
      <h2>Profile Settings</h2>
      <p>Manage your profile information and personal details.</p>
      
      <div style={{ marginTop: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Display Name:</label>
          <input 
            type="text" 
            placeholder="Your display name"
            style={{ padding: '8px', width: '300px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Bio:</label>
          <textarea 
            placeholder="Tell us about yourself"
            rows={4}
            style={{ padding: '8px', width: '300px', border: '1px solid #ddd', borderRadius: '4px', resize: 'vertical' }}
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Website:</label>
          <input 
            type="url" 
            placeholder="https://yourwebsite.com"
            style={{ padding: '8px', width: '300px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
      </div>
    </div>
  );
}

export function SecuritySettings() {
  return (
    <div>
      <h2>Security Settings</h2>
      <p>Manage your account security and privacy settings.</p>
      
      <div style={{ marginTop: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h4>Password</h4>
          <button style={{ 
            padding: '8px 16px', 
            backgroundColor: '#dc3545', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Change Password
          </button>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <h4>Two-Factor Authentication</h4>
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Enable SMS authentication
            </label>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Enable app-based authentication
            </label>
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <h4>Session Management</h4>
          <button style={{ 
            padding: '8px 16px', 
            backgroundColor: '#6c757d', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Sign Out All Devices
          </button>
        </div>
      </div>
    </div>
  );
}

export function NotificationSettings() {
  return (
    <div>
      <h2>Notification Settings</h2>
      <p>Control how and when you receive notifications.</p>
      
      <div style={{ marginTop: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h4>Email Notifications</h4>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" defaultChecked />
              Weekly newsletter
            </label>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" defaultChecked />
              New follower notifications
            </label>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Marketing emails
            </label>
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <h4>Push Notifications</h4>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" defaultChecked />
              Comments and replies
            </label>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Daily digest
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrivacySettings() {
  return (
    <div>
      <h2>Privacy Settings</h2>
      <p>Control your privacy and data sharing preferences.</p>
      
      <div style={{ marginTop: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h4>Profile Visibility</h4>
          <div style={{ marginBottom: '8px' }}>
            <label>
              <input type="radio" name="visibility" value="public" defaultChecked />
              {' '}Public (visible to everyone)
            </label>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label>
              <input type="radio" name="visibility" value="friends" />
              {' '}Friends only
            </label>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label>
              <input type="radio" name="visibility" value="private" />
              {' '}Private
            </label>
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <h4>Data Usage</h4>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Allow analytics tracking
            </label>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Share data with partners
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
