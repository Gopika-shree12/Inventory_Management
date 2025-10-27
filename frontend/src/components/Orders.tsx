import { useState } from 'react';
import { Plus, Package, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Order } from '../types/inventory';

interface OrdersProps {
  orders: Order[];
}

const Orders = ({ orders }: OrdersProps) => {
  const [statusFilter, setStatusFilter] = useState('All');

  const statusOptions = ['All', 'Pending', 'In Transit', 'Delivered', 'Cancelled'];

  const filteredOrders = orders.filter((order) => {
    return statusFilter === 'All' || order.status === statusFilter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Clock className="w-4 h-4" />;
      case 'In Transit':
        return <Package className="w-4 h-4" />;
      case 'Delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'Cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-orange-100 text-orange-700';
      case 'In Transit':
        return 'bg-blue-100 text-blue-700';
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const stats = {
    pending: orders.filter((o) => o.status === 'Pending').length,
    inTransit: orders.filter((o) => o.status === 'In Transit').length,
    delivered: orders.filter((o) => o.status === 'Delivered').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Orders Management</h2>
          <p className="text-slate-600">Track and manage purchase orders</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm font-medium">
          <Plus className="w-5 h-5" />
          New Order
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-50 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Pending Orders</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{stats.pending}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">In Transit</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{stats.inTransit}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-emerald-50 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Delivered</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{stats.delivered}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-900">All Orders</h3>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Order ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Item</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Supplier
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Quantity
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Order Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Expected Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Total Cost
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-4 px-4 text-sm text-slate-900 font-mono">{order.id}</td>
                  <td className="py-4 px-4 text-sm font-medium text-slate-900">
                    {order.item_name}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">{order.supplier}</td>
                  <td className="py-4 px-4 text-sm text-slate-900">{order.quantity}</td>
                  <td className="py-4 px-4 text-sm text-slate-900">
                    {new Date(order.order_date).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-900">
                    {new Date(order.expected_date).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm font-semibold text-slate-900">
                    ${order.total_cost.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No orders found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
