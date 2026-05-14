export enum OrderStatus {
  PENDIENTE = 'PENDIENTE',
  ENVIADO = 'ENVIADO',
  ENTREGADO = 'ENTREGADO',
}

export interface Order {
  id: string;
  customerName: string;
  customerInitials: string;
  status: OrderStatus;
  elapsedTime: string;
  avatarColor?: string;
}

export enum ProductStatus {
  IN_STOCK = 'En Stock',
  LOW_STOCK = 'Stock Bajo',
  OUT_OF_STOCK = 'Agotado',
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  sku: string;
  category: string;
  stockLevel: number;
  stockPercentage: number;
  price: string;
  status: ProductStatus;
  image: string;
}
