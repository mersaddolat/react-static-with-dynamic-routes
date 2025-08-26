import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense } from 'react';
import './App.css';
import './i18n';

// Components
import { LocaleWrapper } from './components/LocaleWrapper';
import { Navigation } from './components/Navigation';
import { DebugInfo } from './components/DebugInfo';

// Pages
import { HomePage } from './pages/HomePage';
import { ArchivePage } from './pages/ArchivePage';
import { BlogPage } from './pages/BlogPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage, GeneralSettings, ProfileSettings, SecuritySettings, NotificationSettings, PrivacySettings } from './pages/SettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Suspense fallback={<div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>}>
          <Routes>
            {/* Redirect root to default locale */}
            <Route path="/" element={<Navigate to="/en" replace />} />
            
            {/* Localized routes */}
            <Route path="/:locale/*" element={<LocaleWrapper><LocalizedApp /></LocaleWrapper>} />
            
            {/* Catch-all route for invalid paths */}
            <Route path="*" element={<Navigate to="/en" replace />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

function LocalizedApp() {
  return (
    <AppLayout>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="archive" element={<ArchivePage />} />
        <Route path="blog/:slug" element={<BlogPage />} />
        <Route path="profile/:username" element={<ProfilePage />} />
        
        {/* Nested settings routes */}
        <Route path="settings" element={<SettingsPage />}>
          <Route index element={<GeneralSettings />} />
          <Route path="profile" element={<ProfileSettings />} />
          <Route path="security" element={<SecuritySettings />} />
          <Route path="notifications" element={<NotificationSettings />} />
          <Route path="privacy" element={<PrivacySettings />} />
        </Route>
        
        {/* 404 for localized routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppLayout>
  );
}

function AppLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Navigation />
      <main>
        {children}
      </main>
      <DebugInfo />
      
      {/* Footer with routing info */}
      <footer style={{ 
        marginTop: '60px',
        padding: '30px 20px',
        backgroundColor: '#343a40',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h3>React Router DOM Feature Comparison</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginTop: '20px',
            textAlign: 'left'
          }}>
            <div>
              <h4>✅ Implemented Features</h4>
              <ul style={{ fontSize: '14px', lineHeight: '1.6' }}>
                <li>Dynamic routes (/blog/:slug)</li>
                <li>URL parameters (useParams)</li>
                <li>Search parameters (?tab=value)</li>
                <li>Nested routing (/settings/*)</li>
                <li>Catch-all routes (*)</li>
                <li>Programmatic navigation</li>
                <li>Multi-language routing</li>
                <li>Route-based code splitting</li>
              </ul>
            </div>
            
            <div>
              <h4>⚠️ Missing Next.js Features</h4>
              <ul style={{ fontSize: '14px', lineHeight: '1.6' }}>
                <li>Server-side rendering (SSR)</li>
                <li>Static site generation (SSG)</li>
                <li>Automatic code splitting</li>
                <li>Built-in SEO optimization</li>
                <li>Image optimization</li>
                <li>API routes</li>
                <li>Built-in performance optimization</li>
                <li>File-system based routing</li>
              </ul>
            </div>
            
            <div>
              <h4>🔧 Additional Setup Required</h4>
              <ul style={{ fontSize: '14px', lineHeight: '1.6' }}>
                <li>Manual SEO meta tags</li>
                <li>Custom build optimization</li>
                <li>Manual code splitting setup</li>
                <li>Bundle size optimization</li>
                <li>Performance monitoring</li>
                <li>Error boundary setup</li>
                <li>Loading state management</li>
                <li>Progressive Web App features</li>
              </ul>
            </div>
          </div>
          
          <p style={{ marginTop: '30px', fontSize: '14px', opacity: '0.8' }}>
            This demo shows React Router DOM capabilities compared to Next.js routing features.
            Current URL: {window.location.pathname}{window.location.search}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
