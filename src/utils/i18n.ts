import { Language, Translation } from '../types';

export const translations: Translation = {
  // Navigation
  home: { fr: 'Accueil', ar: 'الرئيسية' },
  catalog: { fr: 'Catalogue Produits', ar: 'كتالوج المنتجات' },
  quote: { fr: 'Demandes de devis', ar: 'طلبات عروض الأسعار' },
  about: { fr: 'À propos', ar: 'من نحن' },
  blog: { fr: 'Blog / Actualités', ar: 'المدونة / الأخبار' },
  clientSpace: { fr: 'Espace Client', ar: 'مساحة العميل' },
  contact: { fr: 'Contact', ar: 'اتصل بنا' },
  
  // Home page
  welcome: { fr: 'Solutions Techniques Professionnelles', ar: 'الحلول التقنية المهنية' },
  subtitle: { fr: 'Expertise, Innovation et Confiance pour vos projets de sécurité, domotique et éclairage', ar: 'الخبرة والابتكار والثقة لمشاريع الأمان والأتمتة المنزلية والإضاءة' },
  discoverCatalog: { fr: 'Découvrir le catalogue', ar: 'اكتشف الكتالوج' },
  requestQuote: { fr: 'Demander un devis', ar: 'طلب عرض سعر' },
  
  // Categories
  security: { fr: 'Sécurité', ar: 'الأمان' },
  homeAutomation: { fr: 'Domotique', ar: 'الأتمتة المنزلية' },
  lighting: { fr: 'Éclairage', ar: 'الإضاءة' },
  
  // Common
  readMore: { fr: 'Lire la suite', ar: 'اقرأ المزيد' },
  seeAll: { fr: 'Voir tout', ar: 'عرض الكل' },
  search: { fr: 'Rechercher', ar: 'بحث' },
  filter: { fr: 'Filtrer', ar: 'تصفية' },
  all: { fr: 'Tous', ar: 'الكل' },
  
  // Footer
  newsletter: { fr: 'Newsletter', ar: 'النشرة الإخبارية' },
  subscribe: { fr: 'S\'abonner', ar: 'اشترك' },
  followUs: { fr: 'Suivez-nous', ar: 'تابعونا' },
  quickLinks: { fr: 'Liens rapides', ar: 'روابط سريعة' },
  ourProducts: { fr: 'Nos produits', ar: 'منتجاتنا' },
  support: { fr: 'Support', ar: 'الدعم' },
};

export const t = (key: string, language: Language): string => {
  return translations[key]?.[language] || key;
};