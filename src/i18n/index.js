import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  en: {
    translation: {
      navigation: {
        home: 'Home',
        archive: 'Archive',
        blog: 'Blog',
        profile: 'Profile',
        settings: 'Settings'
      },
      pages: {
        home: {
          title: 'Welcome to React Router Test',
          description: 'Testing React Router DOM capabilities'
        },
        archive: {
          title: 'Archive',
          description: 'Browse our archive of content'
        },
        blog: {
          title: 'Blog Post',
          description: 'Reading blog post'
        },
        profile: {
          title: 'User Profile',
          description: 'User profile page'
        },
        settings: {
          title: 'Settings',
          description: 'Application settings'
        },
        notFound: {
          title: '404 - Page Not Found',
          description: 'The page you are looking for does not exist'
        }
      }
    }
  },
  es: {
    translation: {
      navigation: {
        home: 'Inicio',
        archive: 'Archivo',
        blog: 'Blog',
        profile: 'Perfil',
        settings: 'Configuración'
      },
      pages: {
        home: {
          title: 'Bienvenido a la Prueba de React Router',
          description: 'Probando las capacidades de React Router DOM'
        },
        archive: {
          title: 'Archivo',
          description: 'Navega por nuestro archivo de contenido'
        },
        blog: {
          title: 'Entrada de Blog',
          description: 'Leyendo entrada de blog'
        },
        profile: {
          title: 'Perfil de Usuario',
          description: 'Página de perfil de usuario'
        },
        settings: {
          title: 'Configuración',
          description: 'Configuración de la aplicación'
        },
        notFound: {
          title: '404 - Página No Encontrada',
          description: 'La página que buscas no existe'
        }
      }
    }
  },
  fr: {
    translation: {
      navigation: {
        home: 'Accueil',
        archive: 'Archive',
        blog: 'Blog',
        profile: 'Profil',
        settings: 'Paramètres'
      },
      pages: {
        home: {
          title: 'Bienvenue au Test React Router',
          description: 'Test des capacités de React Router DOM'
        },
        archive: {
          title: 'Archive',
          description: 'Parcourez notre archive de contenu'
        },
        blog: {
          title: 'Article de Blog',
          description: 'Lecture d\'article de blog'
        },
        profile: {
          title: 'Profil Utilisateur',
          description: 'Page de profil utilisateur'
        },
        settings: {
          title: 'Paramètres',
          description: 'Paramètres de l\'application'
        },
        notFound: {
          title: '404 - Page Non Trouvée',
          description: 'La page que vous cherchez n\'existe pas'
        }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    
    detection: {
      order: ['path', 'localStorage', 'navigator', 'htmlTag'],
      lookupFromPathIndex: 0,
      checkWhitelist: true
    },

    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
