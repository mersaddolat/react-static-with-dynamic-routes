import { useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SUPPORTED_LOCALES = ['en', 'es', 'fr'];
const DEFAULT_LOCALE = 'en';

export function LocaleWrapper({ children }) {
  const { locale } = useParams();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Only redirect if we're at the root path without locale
    if (!locale && location.pathname === '/') {
      const detectedLocale = i18n.language?.split('-')[0] || DEFAULT_LOCALE;
      const supportedLocale = SUPPORTED_LOCALES.includes(detectedLocale) 
        ? detectedLocale 
        : DEFAULT_LOCALE;
      
      navigate(`/${supportedLocale}`, { replace: true });
      return;
    }

    // If locale exists but is not supported, redirect to default locale
    if (locale && !SUPPORTED_LOCALES.includes(locale)) {
      const pathWithoutLocale = location.pathname.replace(`/${locale}`, '') || '';
      navigate(`/${DEFAULT_LOCALE}${pathWithoutLocale}${location.search}`, { replace: true });
      return;
    }

    // Change language if different from current
    if (locale && locale !== i18n.language) {
      i18n.changeLanguage(locale);
    }
  }, [locale, i18n, navigate, location.pathname, location.search]);

  // For catch-all routes without locale, don't render
  if (!locale) {
    return null;
  }

  // Don't render children until locale is properly set
  if (!SUPPORTED_LOCALES.includes(locale)) {
    return null;
  }

  return children;
}

export function useCurrentLocale() {
  const { locale } = useParams();
  return locale || DEFAULT_LOCALE;
}

export { SUPPORTED_LOCALES, DEFAULT_LOCALE };
