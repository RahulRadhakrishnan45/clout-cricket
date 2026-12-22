export interface RecentProduct {
  _id: string;
  name: string;
  category: string;
  status: boolean;
  createdAt: string;
}

export interface DashboardData {
  totalProducts: number;
  activeProducts: number;
  inactiveProducts: number;
  totalCategories: number;
  recentProducts: RecentProduct[];
}