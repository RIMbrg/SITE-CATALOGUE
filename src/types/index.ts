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

