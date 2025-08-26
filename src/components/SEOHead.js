import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCurrentLocale } from './LocaleWrapper';

export function SEOHead({ 
  title, 
  description, 
  keywords = [], 
  image, 
  type = 'website',
  noindex = false 
}) {
  const { t } = useTranslation();
  const currentLocale = useCurrentLocale();
  const location = useLocation();

  const baseUrl = window.location.origin;
  const currentUrl = baseUrl + location.pathname + location.search;
  
  const defaultTitle = t('pages.home.title');
  const defaultDescription = t('pages.home.description');
  
  const finalTitle = title ? `${title} | React Router Test` : defaultTitle;
  const finalDescription = description || defaultDescription;

  useEffect(() => {
    // Update document title
    document.title = finalTitle;

    // Update meta tags
    updateMetaTag('description', finalDescription);
    updateMetaTag('keywords', keywords.join(', '));
    updateMetaTag('author', 'React Router Test Team');
    updateMetaTag('robots', noindex ? 'noindex,nofollow' : 'index,follow');
    
    // Open Graph tags
    updateMetaProperty('og:title', finalTitle);
    updateMetaProperty('og:description', finalDescription);
    updateMetaProperty('og:url', currentUrl);
    updateMetaProperty('og:type', type);
    updateMetaProperty('og:locale', currentLocale);
    updateMetaProperty('og:site_name', 'React Router Test');
    
    if (image) {
      updateMetaProperty('og:image', image);
    }

    // Twitter Card tags
    updateMetaName('twitter:card', 'summary_large_image');
    updateMetaName('twitter:title', finalTitle);
    updateMetaName('twitter:description', finalDescription);
    
    if (image) {
      updateMetaName('twitter:image', image);
    }

    // Language and canonical
    updateLinkTag('canonical', currentUrl);
    updateLinkTag('alternate', currentUrl.replace(`/${currentLocale}`, '/en'), 'en');
    updateLinkTag('alternate', currentUrl.replace(`/${currentLocale}`, '/es'), 'es');
    updateLinkTag('alternate', currentUrl.replace(`/${currentLocale}`, '/fr'), 'fr');

    // Structured data (JSON-LD)
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": finalTitle,
      "description": finalDescription,
      "url": currentUrl,
      "inLanguage": currentLocale,
      "isPartOf": {
        "@type": "WebSite",
        "name": "React Router Test",
        "url": baseUrl
      }
    };

    updateStructuredData(structuredData);
  }, [finalTitle, finalDescription, currentUrl, currentLocale, keywords, image, type, noindex, baseUrl]);

  return null; // This component doesn't render anything
}

function updateMetaTag(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function updateMetaProperty(property, content) {
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function updateMetaName(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function updateLinkTag(rel, href, hreflang = null) {
  const selector = hreflang 
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
    
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('link');
    tag.rel = rel;
    if (hreflang) tag.hreflang = hreflang;
    document.head.appendChild(tag);
  }
  tag.href = href;
}

function updateStructuredData(data) {
  const existingScript = document.querySelector('script[type="application/ld+json"]');
  if (existingScript) {
    existingScript.remove();
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
