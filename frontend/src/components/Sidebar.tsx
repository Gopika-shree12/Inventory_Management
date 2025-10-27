import { Package, ShoppingCart, TrendingUp, FileText, AlertCircle, BarChart3 } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  showAlert?: boolean;
}

const Sidebar = ({ activeView, setActiveView, showAlert }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'sales', label: 'Sales', icon: TrendingUp },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'alerts', label: 'Alerts', icon: AlertCircle },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen fixed left-0 top-0 overflow-y-auto shadow-elegant backdrop-blur-sm z-10">
      <div className={`p-6 ${showAlert ? 'pt-32' : 'pt-28'}`}>
        <nav>
          <ul className="space-y-3">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  className="animate-slideIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <button
                    onClick={() => setActiveView(item.id)}
                    className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 group ${
                      activeView === item.id
                        ? 'bg-gradient-primary text-white shadow-lg scale-105'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white hover:scale-102'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                        activeView === item.id ? 'text-white' : ''
                      }`}
                    />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
