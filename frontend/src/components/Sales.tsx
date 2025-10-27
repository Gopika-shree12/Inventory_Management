import { useState } from 'react';
import { TrendingUp, Calendar } from 'lucide-react';
import { Sale } from '../types/inventory';

interface SalesProps {
  sales: Sale[];
}

const Sales = ({ sales }: SalesProps) => {
  const [dateFilter, setDateFilter] = useState('all');

  const totalSales = sales.reduce((sum, sale) => sum + sale.total_price, 0);
  const totalUnits = sales.reduce((sum, sale) => sum + sale.quantity, 0);

  const filteredSales = sales.filter((sale) => {
    if (dateFilter === 'all') return true;
    const saleDate = new Date(sale.date);
    const today = new Date();
    if (dateFilter === 'today') {
      return saleDate.toDateString() === today.toDateString();
    }
    if (dateFilter === 'week') {
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      return saleDate >= weekAgo;
    }
    if (dateFilter === 'month') {
      return (
        saleDate.getMonth() === today.getMonth() && saleDate.getFullYear() === today.getFullYear()
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Sales Tracking</h2>
          <p className="text-slate-600">Monitor your sales performance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-emerald-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Total Revenue</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">${totalSales.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Total Transactions</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{sales.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">Units Sold</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalUnits}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-900">Sales History</h3>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-slate-400" />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Item</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Quantity
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Total Price
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale) => (
                <tr
                  key={sale.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-4 px-4 text-sm text-slate-900">
                    {new Date(sale.date).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4 text-sm font-medium text-slate-900">{sale.item_name}</td>
                  <td className="py-4 px-4 text-sm text-slate-600">{sale.customer}</td>
                  <td className="py-4 px-4 text-sm text-slate-900">{sale.quantity}</td>
                  <td className="py-4 px-4 text-sm font-semibold text-emerald-600">
                    ${sale.total_price.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSales.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No sales found for the selected period</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sales;
