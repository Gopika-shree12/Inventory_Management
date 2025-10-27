import { useState } from 'react';
import { Search, Bell, User, X, Package } from 'lucide-react';

interface HeaderProps {
  onBellClick?: () => void;
  onSearch?: (query: string) => void;
  showAlert?: boolean;
  isDatabaseEmpty?: boolean;
  isBackendConnected?: boolean;
}

const Header = ({
  onBellClick,
  onSearch,
  showAlert,
  isDatabaseEmpty = false,
  isBackendConnected = true,
}: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamic user info based on data source
  const getUserInfo = () => {
    if (!isBackendConnected) {
      return {
        name: 'Demo User',
        email: 'demo@mockstore.com',
      };
    } else if (isDatabaseEmpty) {
      return {
        name: 'Sample User',
        email: 'sample@inventory.com',
      };
    } else {
      return {
        name: 'Admin User',
        email: 'admin@inventorypro.com',
      };
    }
  };

  const userInfo = getUserInfo();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (onSearch) {
      onSearch(query);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    if (onSearch) {
      onSearch('');
    }
  };
  return (
    <header
      className={`bg-white shadow-elegant border-b border-slate-200 fixed left-0 right-0 z-20 ${showAlert ? 'top-10' : 'top-0'}`}
    >
      <div className="pl-8 pr-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 animate-slideIn">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-lg">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                InventoryPro
              </h1>
              <p className="text-xs text-slate-500 -mt-1">Management System</p>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-2xl mx-8 animate-fadeIn">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search inventory, orders, or sales..."
              className="w-full pl-12 pr-12 py-3 bg-white/60 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-300 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={onBellClick}
            className="relative p-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 rounded-xl transition-all duration-300 group"
          >
            <Bell className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse-slow"></span>
          </button>

          <div className="flex items-center gap-4 pl-6 border-l border-slate-200">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-800">{userInfo.name}</p>
              <p className="text-xs text-slate-500">{userInfo.email}</p>
            </div>
            <button className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 shadow-lg">
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
