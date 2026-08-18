export interface CustomerCRM {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  totalOrders: number;
  totalSpent: number;
  averageTicket: number;
  loyaltyPoints: number;
  lastOrderDate?: string;
  favoriteProductName?: string;
  createdAt: string;
}

export interface CustomerFilterOptions {
  search?: string;
  minOrders?: number;
  maxOrders?: number;
  minSpent?: number;
  maxSpent?: number;
  classification?: string;
  sortBy?: 'name' | 'totalSpent' | 'totalOrders' | 'lastOrderDate' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}