import { useTranslation } from 'react-i18next';
import { useCurrentLocale } from '../components/LocaleWrapper';
import { SEOHead } from '../components/SEOHead';

export function HomePage() {
  const { t } = useTranslation();
  const currentLocale = useCurrentLocale();

  return (
    <div style={{ padding: '20px' }}>
      <SEOHead 
        title={t('pages.home.title')}
        description={t('pages.home.description')}
        keywords={['react', 'router', 'spa', 'routing', 'javascript']}
      />
      <h1>{t('pages.home.title')}</h1>
      <p>{t('pages.home.description')}</p>
      
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h2>React Router DOM Test Features</h2>
        <ul style={{ lineHeight: '1.6' }}>
          <li><strong>Dynamic Routes:</strong> /blog/:slug, /profile/:username</li>
          <li><strong>Localized Routes:</strong> /{currentLocale}/archive, /{currentLocale}/settings</li>
          <li><strong>Optional Parameters:</strong> /search?query=term&category=blog</li>
          <li><strong>Nested Routing:</strong> /settings/profile, /settings/security</li>
          <li><strong>Catch-all Routes:</strong> {`/* fallback for 404 handling`}</li>
          <li><strong>Programmatic Navigation:</strong> useNavigate() hook</li>
          <li><strong>URL Parameters:</strong> useParams() and useSearchParams()</li>
          <li><strong>Route Guards:</strong> Protected routes simulation</li>
        </ul>
      </div>

      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#e3f2fd', borderRadius: '8px' }}>
        <h3>Current Route Information</h3>
        <p><strong>Locale:</strong> {currentLocale}</p>
        <p><strong>Path:</strong> {window.location.pathname}</p>
        <p><strong>Search:</strong> {window.location.search || 'None'}</p>
        <p><strong>Hash:</strong> {window.location.hash || 'None'}</p>
      </div>
    </div>
  );
}
