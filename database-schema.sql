-- Inventory Management System Database Schema
-- Run this script in your MySQL database
-- You can run this using MySQL Workbench, phpMyAdmin, or command line

-- Create database (optional - you can create this manually)
-- CREATE DATABASE IF NOT EXISTS inventory_management;
-- USE inventory_management;

-- Create inventory_items table
CREATE TABLE IF NOT EXISTS inventory_items (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  sku VARCHAR(100) NOT NULL UNIQUE,
  category VARCHAR(100) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  unit VARCHAR(20) NOT NULL DEFAULT 'pcs',
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  reorder_level INT NOT NULL DEFAULT 0,
  supplier VARCHAR(255),
  last_restocked DATE,
  status ENUM('In Stock', 'Low Stock', 'Out of Stock') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create sales table
CREATE TABLE IF NOT EXISTS sales (
  id VARCHAR(50) PRIMARY KEY,
  item_id VARCHAR(50) NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  date DATE NOT NULL,
  customer VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (item_id) REFERENCES inventory_items(id) ON DELETE CASCADE
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(50) PRIMARY KEY,
  item_id VARCHAR(50) NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  supplier VARCHAR(255) NOT NULL,
  order_date DATE NOT NULL,
  expected_date DATE,
  status ENUM('Pending', 'In Transit', 'Delivered', 'Cancelled') NOT NULL,
  total_cost DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (item_id) REFERENCES inventory_items(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_inventory_items_category ON inventory_items(category);
CREATE INDEX idx_inventory_items_status ON inventory_items(status);
CREATE INDEX idx_sales_date ON sales(date);
CREATE INDEX idx_sales_item_id ON sales(item_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_item_id ON orders(item_id);

-- Insert sample data (optional - you can skip this if you want to start fresh)
INSERT INTO inventory_items (id, name, sku, category, quantity, unit, price, reorder_level, supplier, last_restocked, status) VALUES
('1', 'Wireless Mouse', 'WM-001', 'Electronics', 145, 'pcs', 29.99, 50, 'Tech Supplies Co.', '2025-10-15', 'In Stock'),
('2', 'Office Chair', 'OC-102', 'Furniture', 8, 'pcs', 249.99, 10, 'Furniture World', '2025-10-01', 'Low Stock'),
('3', 'USB-C Cable', 'UC-203', 'Accessories', 0, 'pcs', 19.99, 100, 'Cable Masters', '2025-09-20', 'Out of Stock'),
('4', 'Laptop Stand', 'LS-304', 'Accessories', 62, 'pcs', 49.99, 30, 'Tech Supplies Co.', '2025-10-20', 'In Stock'),
('5', 'Mechanical Keyboard', 'MK-405', 'Electronics', 23, 'pcs', 89.99, 20, 'Tech Supplies Co.', '2025-10-18', 'In Stock'),
('6', 'Monitor 27"', 'MN-506', 'Electronics', 15, 'pcs', 299.99, 10, 'Display Solutions', '2025-10-10', 'In Stock'),
('7', 'Desk Lamp', 'DL-607', 'Office Supplies', 34, 'pcs', 39.99, 25, 'Lighting Inc.', '2025-10-12', 'In Stock'),
('8', 'Webcam HD', 'WC-708', 'Electronics', 4, 'pcs', 79.99, 15, 'Tech Supplies Co.', '2025-09-28', 'Low Stock');

INSERT INTO sales (id, item_id, item_name, quantity, total_price, date, customer) VALUES
('S001', '1', 'Wireless Mouse', 5, 149.95, '2025-10-26', 'John Doe'),
('S002', '4', 'Laptop Stand', 2, 99.98, '2025-10-26', 'Jane Smith'),
('S003', '5', 'Mechanical Keyboard', 1, 89.99, '2025-10-25', 'Bob Johnson'),
('S004', '7', 'Desk Lamp', 3, 119.97, '2025-10-25', 'Alice Williams'),
('S005', '6', 'Monitor 27"', 1, 299.99, '2025-10-24', 'Mike Brown');

INSERT INTO orders (id, item_id, item_name, quantity, supplier, order_date, expected_date, status, total_cost) VALUES
('ORD-001', '3', 'USB-C Cable', 200, 'Cable Masters', '2025-10-24', '2025-10-30', 'In Transit', 3998.00),
('ORD-002', '8', 'Webcam HD', 20, 'Tech Supplies Co.', '2025-10-23', '2025-10-28', 'Pending', 1599.80),
('ORD-003', '2', 'Office Chair', 15, 'Furniture World', '2025-10-20', '2025-10-27', 'In Transit', 3749.85),
('ORD-004', '1', 'Wireless Mouse', 100, 'Tech Supplies Co.', '2025-10-15', '2025-10-22', 'Delivered', 2999.00);