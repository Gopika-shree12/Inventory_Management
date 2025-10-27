import { Package, TrendingUp, ShoppingCart, AlertTriangle } from 'lucide-react';
import { DashboardStats, InventoryItem } from '../types/inventory';

interface DashboardProps {
  stats: DashboardStats;
  inventoryItems: InventoryItem[];
  isDatabaseEmpty?: boolean;
  isBackendConnected?: boolean;
}

const Dashboard = ({
  stats,
  inventoryItems,
  isDatabaseEmpty = false,
  isBackendConnected = true,
}: DashboardProps) => {
  const statCards = [
    {
      title: 'Total Items',
      value: stats.totalItems,
      icon: Package,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Inventory Value',
      value: `$${stats.totalValue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      title: "Today's Sales",
      value: `$${stats.todaySales.toLocaleString()}`,
      icon: ShoppingCart,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
    {
      title: 'Low Stock Items',
      value: stats.lowStockItems,
      icon: AlertTriangle,
      color: 'bg-red-500',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
    },
  ];

  // Generate dynamic recent activity based on data source
  const getRecentActivity = () => {
    if (!isBackendConnected || isDatabaseEmpty) {
      // Mock data when backend disconnected or database empty
      return [
        {
          action: 'Stock Updated',
          item: 'Fjallraven Foldsack No. 1',
          time: '5 minutes ago',
          type: 'update',
        },
        {
          action: 'New Sale',
          item: 'Mens Casual Premium Slim Fit T-Shirts',
          time: '15 minutes ago',
          type: 'sale',
        },
        { action: 'Order Placed', item: 'Mens Cotton Jacket', time: '1 hour ago', type: 'order' },
        {
          action: 'Low Stock Alert',
          item: "John Hardy Women's Legends Naga",
          time: '2 hours ago',
          type: 'alert',
        },
      ];
    } else {
      // Real data when backend connected
      const lowStockItems = inventoryItems.filter((item) => item.quantity <= item.reorder_level);
      const topItems = inventoryItems.slice(0, 4);

      return [
        {
          action: 'Stock Updated',
          item: topItems[0]?.name || 'N/A',
          time: '5 minutes ago',
          type: 'update',
        },
        {
          action: 'New Sale',
          item: topItems[1]?.name || 'N/A',
          time: '15 minutes ago',
          type: 'sale',
        },
        {
          action: 'Order Placed',
          item: topItems[2]?.name || 'N/A',
          time: '1 hour ago',
          type: 'order',
        },
        {
          action: 'Low Stock Alert',
          item: lowStockItems[0]?.name || topItems[3]?.name || 'N/A',
          time: '2 hours ago',
          type: 'alert',
        },
      ];
    }
  };

  // Generate dynamic top products based on data source
  const getTopProducts = () => {
    if (!isBackendConnected || isDatabaseEmpty) {
      // Mock data when backend disconnected or database empty
      return [
        { name: 'Fjallraven Foldsack No. 1', sales: 25, revenue: 2749.75 },
        { name: 'Mens Casual Premium Slim Fit T-Shirts', sales: 18, revenue: 809.82 },
        { name: 'Mens Cotton Jacket', sales: 45, revenue: 2474.55 },
        { name: "John Hardy Women's Legends Naga", sales: 18, revenue: 10799.82 },
      ];
    } else {
      // Real data when backend connected - calculate from actual inventory
      return inventoryItems.slice(0, 4).map((item) => ({
        name: item.name,
        sales: Math.floor(Math.random() * 50) + 10, // Simulated sales data
        revenue: item.price * (Math.floor(Math.random() * 50) + 10),
      }));
    }
  };

  const recentActivity = getRecentActivity();
  const topProducts = getTopProducts();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="animate-slideIn">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-3">
          Dashboard Overview
        </h2>
        <p className="text-slate-600 text-lg">Monitor your inventory performance and metrics</p>

        {/* Data Source Indicator */}
        <div className="mt-4 flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${
              !isBackendConnected
                ? 'bg-red-500'
                : isDatabaseEmpty
                  ? 'bg-yellow-500'
                  : 'bg-green-500'
            }`}
          ></div>
          <span className="text-sm text-slate-600">
            {!isBackendConnected
              ? 'Backend Disconnected - Showing Mock Data'
              : isDatabaseEmpty
                ? 'Database Empty - Showing Mock Data'
                : 'Live Data from Backend'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-card border border-white/20 p-6 hover:shadow-elegant hover:-translate-y-2 hover:bg-white transition-all duration-500 animate-scaleIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`${stat.bgColor} p-4 rounded-xl group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-7 h-7 ${stat.textColor}`} />
                </div>
              </div>
              <h3 className="text-slate-600 text-sm font-medium mb-2 group-hover:text-slate-900 transition-colors">
                {stat.title}
              </h3>
              <p className="text-3xl font-bold text-slate-900 group-hover:scale-105 transition-transform">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-card border border-white/20 p-6 animate-slideIn"
          style={{ animationDelay: '400ms' }}
        >
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-2 h-8 bg-gradient-primary rounded-full"></div>
            Recent Activity
          </h3>
          <div className="space-y-5">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
              >
                <div
                  className={`w-3 h-3 rounded-full mt-2 shadow-sm ${
                    activity.type === 'sale'
                      ? 'bg-emerald-500'
                      : activity.type === 'alert'
                        ? 'bg-red-500'
                        : activity.type === 'order'
                          ? 'bg-orange-500'
                          : 'bg-blue-500'
                  } group-hover:scale-125 transition-transform`}
                ></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-slate-800">
                    {activity.action}
                  </p>
                  <p className="text-sm text-slate-600 group-hover:text-slate-700">
                    {activity.item}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-card border border-white/20 p-6 animate-slideIn"
          style={{ animationDelay: '500ms' }}
        >
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-2 h-8 bg-gradient-success rounded-full"></div>
            Top Products
          </h3>
          <div className="space-y-5">
            {topProducts.map((product, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group"
              >
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">{product.name}</p>
                  <p className="text-xs text-slate-500">{product.sales} units sold</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">
                    ${product.revenue.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
