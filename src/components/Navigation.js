import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCurrentLocale, SUPPORTED_LOCALES } from './LocaleWrapper';

export function Navigation() {
  const { t } = useTranslation();
  const currentLocale = useCurrentLocale();
  const location = useLocation();

  const isActive = (path) => {
    const currentPath = location.pathname.replace(`/${currentLocale}`, '') || '/';
    return currentPath === path;
  };

  const getLocalizedPath = (path) => {
    return `/${currentLocale}${path === '/' ? '' : path}`;
  };

  return (
    <nav style={{ padding: '20px', backgroundColor: '#f5f5f5', marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link 
            to={getLocalizedPath('/')} 
            style={{ 
              textDecoration: isActive('/') ? 'underline' : 'none',
              fontWeight: isActive('/') ? 'bold' : 'normal'
            }}
          >
            {t('navigation.home')}
          </Link>
          <Link 
            to={getLocalizedPath('/archive')} 
            style={{ 
              textDecoration: isActive('/archive') ? 'underline' : 'none',
              fontWeight: isActive('/archive') ? 'bold' : 'normal'
            }}
          >
            {t('navigation.archive')}
          </Link>
          <Link 
            to={getLocalizedPath('/blog/react-router-test')} 
            style={{ 
              textDecoration: location.pathname.includes('/blog/') ? 'underline' : 'none',
              fontWeight: location.pathname.includes('/blog/') ? 'bold' : 'normal'
            }}
          >
            {t('navigation.blog')}
          </Link>
          <Link 
            to={getLocalizedPath('/profile/john-doe')} 
            style={{ 
              textDecoration: location.pathname.includes('/profile/') ? 'underline' : 'none',
              fontWeight: location.pathname.includes('/profile/') ? 'bold' : 'normal'
            }}
          >
            {t('navigation.profile')}
          </Link>
          <Link 
            to={getLocalizedPath('/settings')} 
            style={{ 
              textDecoration: isActive('/settings') ? 'underline' : 'none',
              fontWeight: isActive('/settings') ? 'bold' : 'normal'
            }}
          >
            {t('navigation.settings')}
          </Link>
        </div>
        
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span>Language:</span>
          {SUPPORTED_LOCALES.map(locale => (
            <Link 
              key={locale}
              to={location.pathname.replace(`/${currentLocale}`, `/${locale}`)}
              style={{ 
                padding: '5px 10px',
                backgroundColor: currentLocale === locale ? '#007bff' : '#e9ecef',
                color: currentLocale === locale ? 'white' : 'black',
                textDecoration: 'none',
                borderRadius: '4px',
                fontSize: '12px'
              }}
            >
              {locale.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
