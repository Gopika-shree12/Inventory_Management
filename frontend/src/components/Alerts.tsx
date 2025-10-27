import { AlertTriangle, TrendingDown, Package } from 'lucide-react';
import { InventoryItem } from '../types/inventory';

interface AlertsProps {
  items: InventoryItem[];
  isDatabaseEmpty?: boolean;
  isBackendConnected?: boolean;
}

export function Alerts({ items, isDatabaseEmpty, isBackendConnected }: AlertsProps) {
  const lowStockItems = items.filter(
    (item) => item.quantity <= item.reorder_level && item.quantity > 0
  );
  const outOfStockItems = items.filter((item) => item.quantity === 0);
  const criticalItems = items.filter(
    (item) => item.quantity <= item.reorder_level / 2 && item.quantity > 0
  );

  // System alerts
  const systemAlerts = [];

  if (!isBackendConnected) {
    systemAlerts.push({
      id: 'backend-disconnected',
      alertType: 'Backend Disconnected',
      priority: 'Critical',
      message: 'Unable to connect to backend server. Displaying mock data.',
      icon: AlertTriangle,
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600',
    });
  } else if (isDatabaseEmpty) {
    systemAlerts.push({
      id: 'database-empty',
      alertType: 'Database Empty',
      priority: 'High',
      message: 'The database is empty. Displaying mock data from Fake Store API.',
      icon: Package,
      color: 'bg-yellow-50 border-yellow-200',
      iconColor: 'text-yellow-600',
    });
  }

  const allAlerts = [
    ...systemAlerts,
    ...outOfStockItems.map((item) => ({
      ...item,
      alertType: 'Out of Stock',
      priority: 'Critical',
      icon: Package,
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600',
    })),
    ...criticalItems.map((item) => ({
      ...item,
      alertType: 'Critical Stock',
      priority: 'High',
      icon: AlertTriangle,
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600',
    })),
    ...lowStockItems
      .filter((item) => !criticalItems.includes(item))
      .map((item) => ({
        ...item,
        alertType: 'Low Stock',
        priority: 'Medium',
        icon: TrendingDown,
        color: 'bg-yellow-50 border-yellow-200',
        iconColor: 'text-yellow-600',
      })),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Stock Alerts</h2>
        <p className="text-slate-600">Monitor items requiring immediate attention</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-red-50 p-3 rounded-lg">
              <Package className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Out of Stock</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{outOfStockItems.length}</p>
          <p className="text-xs text-red-600 mt-2">Requires immediate action</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-50 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Critical Stock</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{criticalItems.length}</p>
          <p className="text-xs text-orange-600 mt-2">Reorder soon</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-yellow-50 p-3 rounded-lg">
              <TrendingDown className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Low Stock</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{lowStockItems.length}</p>
          <p className="text-xs text-yellow-600 mt-2">Monitor closely</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">All Alerts</h3>

        {allAlerts.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-emerald-600" />
            </div>
            <p className="text-lg font-semibold text-slate-900 mb-2">All Stock Levels Healthy!</p>
            <p className="text-slate-500">No items require immediate attention</p>
          </div>
        ) : (
          <div className="space-y-4">
            {allAlerts.map((alert) => {
              const Icon = alert.icon;
              return (
                <div
                  key={alert.id}
                  className={`border rounded-lg p-4 ${alert.color} hover:shadow-md transition-shadow`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        <Icon className={`w-5 h-5 ${alert.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-base font-bold text-slate-900">
                            {'name' in alert ? alert.name : alert.alertType}
                          </h4>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              alert.priority === 'Critical'
                                ? 'bg-red-600 text-white'
                                : alert.priority === 'High'
                                  ? 'bg-orange-600 text-white'
                                  : 'bg-yellow-600 text-white'
                            }`}
                          >
                            {alert.priority}
                          </span>
                        </div>

                        {/* System Alert - show message */}
                        {'message' in alert && (
                          <div className="text-sm text-slate-700">
                            <p>{alert.message}</p>
                          </div>
                        )}

                        {/* Inventory Alert - show detailed info */}
                        {'sku' in alert && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-slate-600 text-xs">SKU</p>
                              <p className="font-semibold text-slate-900">{alert.sku}</p>
                            </div>
                            <div>
                              <p className="text-slate-600 text-xs">Current Stock</p>
                              <p className="font-semibold text-slate-900">
                                {alert.quantity} {alert.unit}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-600 text-xs">Reorder Level</p>
                              <p className="font-semibold text-slate-900">
                                {alert.reorder_level} {alert.unit}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-600 text-xs">Supplier</p>
                              <p className="font-semibold text-slate-900">{alert.supplier}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    {/* Only show Create Order button for inventory alerts */}
                    {'sku' in alert && (
                      <button className="ml-4 px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium whitespace-nowrap">
                        Create Order
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Alerts;
