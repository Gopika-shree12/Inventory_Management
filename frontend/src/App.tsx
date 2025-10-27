import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import InventoryList from './components/InventoryList';
import ItemForm from './components/ItemForm';
import Sales from './components/Sales';
import Orders from './components/Orders';
import Reports from './components/Reports';
import Alerts from './components/Alerts';
import { InventoryItem, Sale, Order, DashboardStats } from './types/inventory';
import {
  getInventoryItems,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  getSales,
  getOrders,
  getDashboardStats,
} from './services/database';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalItems: 0,
    totalValue: 0,
    lowStockItems: 0,
    todaySales: 0,
  });
  const [showItemForm, setShowItemForm] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [isUsingMockData, setIsUsingMockData] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState<InventoryItem[]>([]);
  const [isDatabaseEmpty, setIsDatabaseEmpty] = useState(false);
  const [isBackendConnected, setIsBackendConnected] = useState(true);

  useEffect(() => {
    loadData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadData = async () => {
    try {
      setLoading(true);
      setIsUsingMockData(false);
      setIsBackendConnected(true);
      setIsDatabaseEmpty(false);

      const [items, salesData, ordersData, stats] = await Promise.all([
        getInventoryItems(),
        getSales(),
        getOrders(),
        getDashboardStats(),
      ]);

      // Check if database is empty (no items)
      if (!items || items.length === 0) {
        setIsDatabaseEmpty(true);
        setIsUsingMockData(true);
        // Load mock data when database is empty
        await loadMockData();
        return;
      }

      setInventoryItems(items);
      setFilteredItems(items);
      setSales(salesData);
      setOrders(ordersData);
      setDashboardStats(stats);
    } catch (error) {
      console.error('Error loading data from backend:', error);
      setIsBackendConnected(false);
      setIsUsingMockData(true);
      setIsDatabaseEmpty(false);
      // Load mock data when backend is not available
      await loadMockData();
    } finally {
      setLoading(false);
    }
  };

  const loadMockData = async () => {
    try {
      // Fallback to Fake Store API for demo products
      const response = await fetch('https://fakestoreapi.com/products');
      const products = await response.json();

      // Transform Fake Store API products to our inventory format
      const transformedItems: InventoryItem[] = products
        .slice(0, 8)
        .map(
          (
            product: { id: number; title: string; category: string; price: number },
            index: number
          ) => ({
            id: index + 1,
            name: product.title,
            sku: `FS-${product.id.toString().padStart(3, '0')}`,
            category: product.category,
            quantity: Math.floor(Math.random() * 100) + 10, // Random quantity 10-110
            unit: 'pcs',
            price: product.price,
            reorder_level: Math.floor(Math.random() * 20) + 10, // Random reorder level 10-30
            supplier: 'Fake Store API',
            last_restocked: new Date().toISOString().split('T')[0],
            status: Math.random() > 0.8 ? 'Low Stock' : 'In Stock', // 80% in stock, 20% low stock
          })
        );

      // Generate mock sales data based on inventory items
      const mockSales: Sale[] = [];
      const customerNames = [
        'John Doe',
        'Jane Smith',
        'Bob Johnson',
        'Alice Brown',
        'Charlie Wilson',
        'Diana Davis',
      ];

      for (let i = 0; i < 15; i++) {
        const randomItem = transformedItems[Math.floor(Math.random() * transformedItems.length)];
        const quantity = Math.floor(Math.random() * 5) + 1; // 1-5 items
        const saleDate = new Date();
        saleDate.setDate(saleDate.getDate() - Math.floor(Math.random() * 30)); // Last 30 days

        mockSales.push({
          id: i + 1,
          item_id: randomItem.id,
          item_name: randomItem.name,
          customer: customerNames[Math.floor(Math.random() * customerNames.length)],
          quantity,
          total_price: randomItem.price * quantity,
          date: saleDate.toISOString().split('T')[0],
        });
      }

      // Generate mock orders data based on inventory items
      const mockOrders: Order[] = [];
      const suppliers = [
        'Global Supplies Inc.',
        'Tech Parts Co.',
        'Office Essentials Ltd.',
        'Industrial Materials Corp.',
      ];
      const orderStatuses: ('Pending' | 'In Transit' | 'Delivered' | 'Cancelled')[] = [
        'Pending',
        'In Transit',
        'Delivered',
        'Cancelled',
      ];

      for (let i = 0; i < 10; i++) {
        const randomItem = transformedItems[Math.floor(Math.random() * transformedItems.length)];
        const quantity = Math.floor(Math.random() * 20) + 5; // 5-25 items
        const orderDate = new Date();
        orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 45)); // Last 45 days
        const expectedDate = new Date(orderDate);
        expectedDate.setDate(expectedDate.getDate() + Math.floor(Math.random() * 14) + 3); // 3-17 days later

        mockOrders.push({
          id: i + 1,
          item_id: randomItem.id,
          item_name: randomItem.name,
          supplier: suppliers[Math.floor(Math.random() * suppliers.length)],
          quantity,
          order_date: orderDate.toISOString().split('T')[0],
          expected_date: expectedDate.toISOString().split('T')[0],
          status: orderStatuses[Math.floor(Math.random() * orderStatuses.length)],
          total_cost: randomItem.price * quantity * 0.8, // 20% discount for bulk orders
        });
      }

      // Calculate dashboard stats from transformed items
      const totalValue = transformedItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const lowStockItems = transformedItems.filter((item) => item.status === 'Low Stock').length;
      const todaySales = mockSales.filter(
        (sale) => sale.date === new Date().toISOString().split('T')[0]
      ).length;

      setInventoryItems(transformedItems);
      setFilteredItems(transformedItems);
      setSales(mockSales);
      setOrders(mockOrders);
      setDashboardStats({
        totalItems: transformedItems.length,
        totalValue: Math.round(totalValue * 100) / 100,
        lowStockItems,
        todaySales,
      });
    } catch (fallbackError) {
      console.error('Error loading fallback data:', fallbackError);
      // Final fallback - empty data
      setInventoryItems([]);
      setFilteredItems([]);
      setSales([]);
      setOrders([]);
      setDashboardStats({
        totalItems: 0,
        totalValue: 0,
        lowStockItems: 0,
        todaySales: 0,
      });
    }
  };

  const handleAddItem = () => {
    setEditingItem(undefined);
    setShowItemForm(true);
  };

  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item);
    setShowItemForm(true);
  };

  const handleSaveItem = async (itemData: Partial<InventoryItem>) => {
    try {
      if (editingItem) {
        const updatedItem = await updateInventoryItem(editingItem.id, {
          ...itemData,
          status:
            (itemData.quantity || 0) === 0
              ? 'Out of Stock'
              : (itemData.quantity || 0) <= (itemData.reorder_level || 0)
                ? 'Low Stock'
                : 'In Stock',
        });
        setInventoryItems(
          inventoryItems.map((item) => (item.id === editingItem.id ? updatedItem : item))
        );
      } else {
        const newItem = await createInventoryItem({
          name: itemData.name || '',
          sku: itemData.sku || '',
          category: itemData.category || '',
          quantity: itemData.quantity || 0,
          unit: itemData.unit || 'pcs',
          price: itemData.price || 0,
          reorder_level: itemData.reorder_level || 0,
          supplier: itemData.supplier || '',
          last_restocked: new Date().toISOString().split('T')[0],
          status:
            itemData.quantity === 0
              ? 'Out of Stock'
              : (itemData.quantity || 0) <= (itemData.reorder_level || 0)
                ? 'Low Stock'
                : 'In Stock',
        });
        setInventoryItems([...inventoryItems, newItem]);
      }
      // Reload stats after item change
      const stats = await getDashboardStats();
      setDashboardStats(stats);
      setShowItemForm(false);
      setEditingItem(undefined);
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Failed to save item. Please try again.');
    }
  };

  const handleDeleteItem = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteInventoryItem(id);
        setInventoryItems(inventoryItems.filter((item) => item.id !== id));
        // Reload stats after deletion
        const stats = await getDashboardStats();
        setDashboardStats(stats);
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Failed to delete item. Please try again.');
      }
    }
  };

  const handleCancelForm = () => {
    setShowItemForm(false);
    setEditingItem(undefined);
  };

  const handleBellClick = () => {
    setActiveView('alerts');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (!query.trim()) {
      // If search is empty, show all items
      setFilteredItems(inventoryItems);
      return;
    }

    // Filter inventory items based on search query
    const filtered = inventoryItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.sku.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.supplier.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredItems(filtered);

    // Auto-switch to inventory view if searching and items found
    if (filtered.length > 0 && activeView !== 'inventory') {
      setActiveView('inventory');
    }
  };

  const renderView = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading...</div>
        </div>
      );
    }

    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard
            stats={dashboardStats}
            inventoryItems={inventoryItems}
            isDatabaseEmpty={isDatabaseEmpty}
            isBackendConnected={isBackendConnected}
          />
        );
      case 'inventory':
        return (
          <InventoryList
            items={searchQuery ? filteredItems : inventoryItems}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            onAdd={handleAddItem}
            searchQuery={searchQuery}
          />
        );
      case 'sales':
        return <Sales sales={sales} />;
      case 'orders':
        return <Orders orders={orders} />;
      case 'reports':
        return (
          <Reports
            inventoryItems={inventoryItems}
            sales={sales}
            orders={orders}
            isDatabaseEmpty={isDatabaseEmpty}
            isBackendConnected={isBackendConnected}
          />
        );
      case 'alerts':
        return (
          <Alerts
            items={inventoryItems}
            isDatabaseEmpty={isDatabaseEmpty}
            isBackendConnected={isBackendConnected}
          />
        );
      default:
        return (
          <Dashboard
            stats={dashboardStats}
            inventoryItems={inventoryItems}
            isDatabaseEmpty={isDatabaseEmpty}
            isBackendConnected={isBackendConnected}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Sidebar activeView={activeView} setActiveView={setActiveView} showAlert={isUsingMockData} />
      {isUsingMockData && (
        <div className="fixed top-0 left-0 right-0 bg-amber-500 text-white text-center py-2 z-50 font-medium text-sm h-10 flex items-center justify-center">
          {!isBackendConnected
            ? '⚠️ Backend not connected - Using mock data for demonstration'
            : isDatabaseEmpty
              ? 'ℹ️ Database is empty - Displaying sample data from Fake Store API'
              : '⚠️ Using mock data for demonstration'}
        </div>
      )}
      <Header
        onBellClick={handleBellClick}
        onSearch={handleSearch}
        showAlert={isUsingMockData}
        isDatabaseEmpty={isDatabaseEmpty}
        isBackendConnected={isBackendConnected}
      />
      <div className={`${isUsingMockData ? 'pt-32' : 'pt-24'} ml-64 min-h-screen`}>
        <main className="p-8">
          <div className="animate-fadeIn">{renderView()}</div>
        </main>
      </div>
      {showItemForm && (
        <ItemForm item={editingItem} onSave={handleSaveItem} onCancel={handleCancelForm} />
      )}
    </div>
  );
}

export default App;
