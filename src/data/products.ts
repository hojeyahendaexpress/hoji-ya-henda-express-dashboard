import { OrderStatus } from '@/components/dashboard/ui/table-components';

export interface Product {
  id: string;
  image: string;
  name: string;
  storePrice: string;
  appPrice: string;
  commotions: string;

  stores: string;
  storePhone: string;

  categories: string;
  location: string;
  quantities: string;
  views: string;
  color: string;
  status: OrderStatus;
}

export const products: Product[] = [
  {
    id: '#392667',
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300',
    name: 'Adidas Sampa preta',
    storePrice: '19.000 Kz',
    appPrice: '10.000 Kz',
    commotions: '6.000 Kz',
    stores: 'Loja Nº 56 Rua principal do arreio',
    storePhone: '934 654 897',
    categories: 'Calçados Masculino',
    quantities: '8.000',
    views: '10',
    color: 'Branco',
    location: 'Luanda, Angola hoje ya henda',
    status: 'inactive',
  },

  {
    id: '#292667',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300',
    name: 'Adidas Sampa preta',
    storePrice: '19.000 Kz',
    appPrice: '10.000 Kz',
    commotions: '6.000 Kz',
    stores: 'Loja Nº 56 Rua principal do arreio',
    storePhone: '934 654 897',
    categories: 'Calçados Masculino',
    quantities: '8.000',
    views: '10',
    color: 'Vermelho',
    location: 'Luanda, Angola hoje ya henda',
    status: 'active',
  },

  {
    id: '#192667',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300',
    name: 'Adidas Sampa preta',
    storePrice: '19.000 Kz',
    appPrice: '10.000 Kz',
    commotions: '6.000 Kz',
    stores: 'Loja Nº 56 Rua principal do arreio',
    storePhone: '934 654 897',
    categories: 'Calçados Masculino',
    quantities: '8.000',
    views: '10',
    color: 'Amarelo',
    location: 'Luanda, Angola hoje ya henda',
    status: 'active',
  },
];
