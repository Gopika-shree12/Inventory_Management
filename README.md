# 📦 InventoryPro - Smart Inventory Management System

A sophisticated, full-stack inventory management application with intelligent data source handling, real-time synchronization, and a beautiful modern UI.

![InventoryPro](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-18.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange)

## ✨ Key Features

### 🎯 Smart Data Management

- **Intelligent Data Sources**: Automatic switching between live data, sample data, and offline mode
- **Real-time Synchronization**: Live updates across all components
- **Data Source Indicators**: Clear visual feedback on data state (🟢 Live, 🟡 Empty DB, 🔴 Offline)
- **Graceful Fallbacks**: Seamless experience even when backend is unavailable

### 📊 Advanced Features

- **📦 Inventory Management**: Complete CRUD operations with real-time validation
- **💰 Sales Tracking**: Comprehensive transaction recording with analytics
- **📋 Order Management**: Full lifecycle purchase order management
- **📊 Dashboard Analytics**: Dynamic insights with context-aware content
- **🚨 Smart Alerts**: Multi-level priority alert system with system status notifications
- **📈 Dynamic Reports**: Context-aware report generation based on data source
- **🔄 Real-time Updates**: Live data synchronization with intelligent fallbacks
- **📱 Modern UI/UX**: Glass morphism design with smooth animations

## 🛠️ Tech Stack

### Frontend

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, consistent icons

### Backend

- **FastAPI** - High-performance Python web framework
- **MySQL** - Reliable relational database
- **Pydantic** - Data validation and serialization
- **Uvicorn** - ASGI server for production deployment

### Development Tools

- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing and optimization

## 📁 Project Structure

```
project/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Alerts.tsx    # Low-stock alerts component
│   │   │   ├── Dashboard.tsx # Main dashboard with analytics
│   │   │   ├── Header.tsx    # Application header
│   │   │   ├── InventoryList.tsx # Inventory management
│   │   │   ├── ItemForm.tsx  # Add/edit inventory items
│   │   │   ├── Orders.tsx    # Purchase order management
│   │   │   ├── Reports.tsx   # Reporting interface
│   │   │   ├── Sales.tsx     # Sales tracking
│   │   │   └── Sidebar.tsx   # Navigation sidebar
│   │   ├── data/
│   │   │   └── mockData.ts   # Legacy mock data (replaced)
│   │   ├── services/
│   │   │   └── database.ts   # API service functions
│   │   ├── types/
│   │   │   └── inventory.ts  # TypeScript type definitions
│   │   ├── App.tsx           # Main application component
│   │   ├── index.css         # Global styles
│   │   └── main.tsx          # Application entry point
│   ├── package.json          # Frontend dependencies
│   └── vite.config.ts        # Vite configuration
├── backend/                  # FastAPI backend application
│   ├── main.py               # FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment variables
└── README.md                 # Project documentation
```

## 🏁 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **MySQL** (v8.0 or higher)
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Arun-S-1505/inventory-management-system.git
   cd inventory-management-system
   ```

2. **Set up the backend**

   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Configure the database**

   ```sql
   CREATE DATABASE inventory_management;
   -- Configure your MySQL credentials in backend/.env
   ```

4. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

Create a `.env` file in the backend directory:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=inventory_management
DB_PORT=3306
```

### Running the Application

1. **Start the backend server**

   ```bash
   cd backend
   python main.py
   ```

   The API will be available at `http://localhost:8000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 📡 API Endpoints

### Inventory Management

- `GET /inventory` - Get all inventory items
- `POST /inventory` - Create new inventory item
- `PUT /inventory/{item_id}` - Update inventory item
- `DELETE /inventory/{item_id}` - Delete inventory item

### Sales Management

- `GET /sales` - Get all sales transactions
- `POST /sales` - Record new sale

### Order Management

- `GET /orders` - Get all purchase orders
- `POST /orders` - Create new purchase order
- `PUT /orders/{order_id}/status` - Update order status

### Analytics

- `GET /dashboard/stats` - Get dashboard statistics

## 🎨 Features in Detail

### Dashboard

- Real-time inventory value calculation
- Low-stock item alerts
- Today's sales summary
- Quick access to all major functions

### Inventory Management

- Add, edit, and delete inventory items
- Automatic stock level monitoring
- Category-based organization
- Supplier tracking
- Reorder level management

### Sales Tracking

- Transaction history with customer details
- Revenue analytics
- Date-based filtering
- Item-wise sales breakdown

### Order Management

- Purchase order creation and tracking
- Supplier management
- Order status updates (Pending, In Transit, Delivered, Cancelled)
- Cost tracking and analysis

### Smart Alerts

- Automatic low-stock notifications
- Reorder recommendations
- Critical inventory warnings

## 🔧 Development

### Available Scripts

**Frontend:**

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

**Backend:**

```bash
python main.py   # Start FastAPI server
```

### Code Quality

- **ESLint**: Configured for React/TypeScript best practices
- **TypeScript**: Strict type checking enabled
- **Prettier**: Code formatting (via ESLint)

### Database Schema

```sql
-- Inventory Items Table
CREATE TABLE inventory_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(100),
    quantity INT NOT NULL,
    unit VARCHAR(20) DEFAULT 'pcs',
    price DECIMAL(10,2) NOT NULL,
    reorder_level INT DEFAULT 10,
    supplier VARCHAR(255),
    last_restocked DATE,
    status ENUM('In Stock', 'Low Stock', 'Out of Stock') DEFAULT 'In Stock'
);

-- Sales Table
CREATE TABLE sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT,
    item_name VARCHAR(255),
    quantity INT NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    date DATE NOT NULL,
    customer VARCHAR(255),
    FOREIGN KEY (item_id) REFERENCES inventory_items(id)
);

-- Orders Table
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT,
    item_name VARCHAR(255),
    quantity INT NOT NULL,
    supplier VARCHAR(255),
    order_date DATE NOT NULL,
    expected_date DATE,
    status ENUM('Pending', 'In Transit', 'Delivered', 'Cancelled') DEFAULT 'Pending',
    total_cost DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (item_id) REFERENCES inventory_items(id)
);
```

## 🚀 Deployment

### Frontend Deployment

```bash
cd frontend
npm run build
# Deploy the dist/ folder to your web server
```

### Backend Deployment

```bash
# Use a production ASGI server like Gunicorn
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure code passes linting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Fake Store API** - Used for demo product data
- **React** - For the amazing frontend framework
- **FastAPI** - For the blazing-fast backend framework
- **Tailwind CSS** - For the beautiful styling system

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.

---

**Happy Inventory Managing! 🎉**
