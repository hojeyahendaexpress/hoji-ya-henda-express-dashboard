import { OrderStatus } from '@/components/dashboard/ui/table-components';

export interface Order {
  id: string;
  productImages: string[];
  productPrice: string;
  deliveryPrice: string;
  customerName: string;
  customerPhone: string;
  location: string;
  courierName: string;
  courierPhone: string;
  createdAt: string;
  status: OrderStatus;
}

export const orders: Order[] = [
  {
    id: '#192667',
    productImages: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300',
    ],
    productPrice: '19.000 Kz',
    deliveryPrice: '8.000 Kz',
    customerName: 'Edgar Barros',
    customerPhone: '934 654 897',
    location: 'Luanda, Angola',
    courierName: 'Carlos Manuel',
    courierPhone: '923 456 789',
    createdAt: '2026-07-19T10:45:00',
    status: 'completed',
  },
  {
    id: '#192668',
    productImages: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=300',
    ],
    productPrice: '45.000 Kz',
    deliveryPrice: '5.000 Kz',
    customerName: 'Ana Silva',
    customerPhone: '923 111 222',
    location: 'Benguela, Angola',
    courierName: 'João Pedro',
    courierPhone: '935 456 123',
    createdAt: '2026-07-18T14:30:00',
    status: 'pending',
  },
  {
    id: '#192669',
    productImages: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=300',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300',
    ],
    productPrice: '72.500 Kz',
    deliveryPrice: '7.500 Kz',
    customerName: 'Maria Gomes',
    customerPhone: '928 654 321',
    location: 'Huambo, Angola',
    courierName: 'Paulo Costa',
    courierPhone: '945 888 777',
    createdAt: '2026-07-17T09:15:00',
    status: 'delivering',
  },
  {
    id: '#192670',
    productImages: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
    ],
    productPrice: '98.000 Kz',
    deliveryPrice: '10.000 Kz',
    customerName: 'Pedro Mateus',
    customerPhone: '921 987 654',
    location: 'Lubango, Angola',
    courierName: 'Bruno Miguel',
    courierPhone: '932 222 333',
    createdAt: '2026-07-16T18:20:00',
    status: 'cancelled',
  },
  {
    id: '#192671',
    productImages: [
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=300',
    ],
    productPrice: '150.000 Kz',
    deliveryPrice: '12.000 Kz',
    customerName: 'Helena Santos',
    customerPhone: '924 567 890',
    location: 'Cabinda, Angola',
    courierName: 'Ricardo José',
    courierPhone: '933 444 555',
    createdAt: '2026-07-15T12:40:00',
    status: 'completed',
  },
];


