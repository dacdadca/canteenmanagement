export interface User {
  id: number;
  username: string;
  role: 'admin' | 'cashier';
}

export interface Item {
  id: number;
  name: string;
  category: 'meals' | 'drinks' | 'snacks';
  price: number;
  stock_level: number;
  is_available: boolean;
  image_url?: string;
}

export interface CartItem extends Item {
  quantity: number;
}

export interface Order {
  id: number;
  user_id: number;
  username?: string;
  total_amount: number;
  payment_method: 'cash' | 'cashless';
  status: 'completed' | 'voided';
  created_at: string;
  voided_at?: string;
}

export interface DailySummary {
  total_orders: number;
  total_revenue: number;
}

export interface BestSeller {
  name: string;
  sold_count: number;
}
