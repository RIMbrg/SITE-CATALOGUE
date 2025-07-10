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

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

export interface QuoteRequest {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  products: string[];
  message: string;
  status: 'pending' | 'processing' | 'sent';
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'integrator' | 'admin';
  company: string;
}

export type Language = 'fr' | 'ar';

export interface Translation {
  [key: string]: {
    fr: string;
    ar: string;
  };
}