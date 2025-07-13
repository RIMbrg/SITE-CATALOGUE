export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  specs: Record<string, string>;
  documentation: string[];
  featured: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: 'lancement' | 'evenement' | 'partenariat';
  tags: string[];
}

