export type Store = {
  id: string;
  mallId: string;
  name: string;
  kind: 'store' | 'restaurant';
  categories: string[];
  description: string;
  keywords: string[];
  location: string;
};
