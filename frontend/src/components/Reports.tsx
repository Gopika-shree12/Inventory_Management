import { FileText, Download, TrendingUp, Package, DollarSign } from 'lucide-react';
import { InventoryItem, Sale, Order } from '../types/inventory';

interface ReportsProps {
  inventoryItems?: InventoryItem[];
  sales?: Sale[];
  orders?: Order[];
  isDatabaseEmpty?: boolean;
  isBackendConnected?: boolean;
}

const Reports = ({
  inventoryItems = [],
  sales = [],
  orders = [],
  isDatabaseEmpty = false,
  isBackendConnected = true,
}: ReportsProps) => {
  const reportTypes = [
    {
      title: 'Inventory Summary Report',
      description: 'Complete overview of all inventory items with current stock levels',
      icon: Package,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Sales Report',
      description: 'Detailed sales data with revenue analysis and trends',
      icon: TrendingUp,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Financial Report',
      description: 'Revenue, costs, and profit margins analysis',
      icon: DollarSign,
      color: 'bg-orange-50 text-orange-600',
    },
    {
      title: 'Low Stock Report',
      description: 'Items that need reordering based on reorder levels',
      icon: Package,
      color: 'bg-red-50 text-red-600',
    },
  ];

  // Generate dynamic recent reports based on data source
  const getRecentReports = () => {
    const currentDate = new Date();
    const dataType = !isBackendConnected
      ? 'Mock Data'
      : isDatabaseEmpty
        ? 'Sample Data'
        : 'Live Data';

    return [
      {
        name: `Monthly Inventory Report - ${dataType} - ${currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`,
        date: new Date(currentDate.setDate(currentDate.getDate() - 2)).toISOString().split('T')[0],
        size: '2.4 MB',
      },
      {
        name: `Sales Summary - ${dataType} - Q${Math.ceil((currentDate.getMonth() + 1) / 3)} ${currentDate.getFullYear()}`,
        date: new Date(currentDate.setDate(currentDate.getDate() - 7)).toISOString().split('T')[0],
        size: '1.8 MB',
      },
      {
        name: `Quarterly Financial Report - ${dataType}`,
        date: new Date(currentDate.setDate(currentDate.getDate() - 12)).toISOString().split('T')[0],
        size: '3.1 MB',
      },
      {
        name: `Low Stock Alert Report - ${dataType}`,
        date: new Date(currentDate.setDate(currentDate.getDate() - 17)).toISOString().split('T')[0],
        size: '856 KB',
      },
    ];
  };

  const recentReports = getRecentReports();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Reports & Analytics</h2>
        <p className="text-slate-600">Generate and download comprehensive reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${report.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <button className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                  <Download className="w-4 h-4" />
                  Generate
                </button>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{report.title}</h3>
              <p className="text-sm text-slate-600">{report.description}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Reports</h3>
        <div className="space-y-4">
          {recentReports.map((report, index) => (
            <div
              key={index}
              className="flex items-center justify-between pb-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 p-3 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 p-3 rounded-lg">
                  <FileText className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{report.name}</p>
                  <p className="text-xs text-slate-500">
                    Generated on {new Date(report.date).toLocaleDateString()} • {report.size}
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <p className="text-2xl font-bold text-slate-900">{inventoryItems.length}</p>
            <p className="text-xs text-slate-600 mt-1">Total Products</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <p className="text-2xl font-bold text-slate-900">
              ${sales.reduce((sum, sale) => sum + sale.total_price, 0).toLocaleString()}
            </p>
            <p className="text-xs text-slate-600 mt-1">Total Revenue</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <p className="text-2xl font-bold text-slate-900">{orders.length}</p>
            <p className="text-xs text-slate-600 mt-1">Total Orders</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <p className="text-2xl font-bold text-slate-900">
              {inventoryItems.filter((item) => item.quantity <= item.reorder_level).length}
            </p>
            <p className="text-xs text-slate-600 mt-1">Low Stock Items</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
