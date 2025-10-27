export interface InventoryItem {
  id: number;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  reorder_level: number;
  supplier: string;
  last_restocked: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Sale {
  id: number;
  item_id: number;
  item_name: string;
  quantity: number;
  total_price: number;
  date: string;
  customer: string;
}

export interface Order {
  id: number;
  item_id: number;
  item_name: string;
  quantity: number;
  supplier: string;
  order_date: string;
  expected_date: string;
  status: 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled';
  total_cost: number;
}

export interface DashboardStats {
  totalItems: number;
  totalValue: number;
  lowStockItems: number;
  todaySales: number;
}
