from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="Inventory Management API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database configuration
DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'user': os.getenv('DB_USER', 'root'),
    'password': os.getenv('DB_PASSWORD', ''),
    'database': os.getenv('DB_NAME', 'inventory_management'),
    'port': int(os.getenv('DB_PORT', 3306))
}

# Pydantic models
class InventoryItemBase(BaseModel):
    name: str
    sku: str
    category: str
    quantity: int
    unit: str = "pcs"
    price: float
    reorder_level: int
    supplier: Optional[str] = None
    last_restocked: str
    status: str

class InventoryItem(InventoryItemBase):
    id: int

class InventoryItemCreate(InventoryItemBase):
    pass

class SaleBase(BaseModel):
    item_id: int
    item_name: str
    quantity: int
    total_price: float
    date: str
    customer: Optional[str] = None

class Sale(SaleBase):
    id: int

class SaleCreate(SaleBase):
    pass

class OrderBase(BaseModel):
    item_id: int
    item_name: str
    quantity: int
    supplier: str
    order_date: str
    expected_date: Optional[str] = None
    status: str
    total_cost: float

class Order(OrderBase):
    id: int

class OrderCreate(OrderBase):
    pass

class OrderStatusUpdate(BaseModel):
    status: str

class DashboardStats(BaseModel):
    totalItems: int
    totalValue: float
    lowStockItems: int
    todaySales: float

# Database connection
def get_db_connection():
    try:
        connection = mysql.connector.connect(**DB_CONFIG)
        return connection
    except Error as e:
        raise HTTPException(status_code=500, detail=f"Database connection failed: {str(e)}")

# API Routes

@app.get("/inventory", response_model=List[InventoryItem])
async def get_inventory_items():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM inventory_items")
        items = cursor.fetchall()
        # Convert database field names to match Pydantic model
        converted_items = []
        for item in items:
            converted_item = {
                'id': item['id'],
                'name': item['name'],
                'sku': item['sku'],
                'category': item['category'],
                'quantity': item['quantity'],
                'unit': item['unit'],
                'price': float(item['price']),
                'reorder_level': item['reorder_level'],
                'supplier': item['supplier'],
                'last_restocked': str(item['last_restocked']) if item['last_restocked'] else '',
                'status': item['status']
            }
            converted_items.append(converted_item)
        return converted_items
    except Error as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch inventory: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.post("/inventory", response_model=InventoryItem)
async def create_inventory_item(item: InventoryItemCreate):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        sql = """
        INSERT INTO inventory_items (name, sku, category, quantity, unit, price, reorder_level, supplier, last_restocked, status)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        values = (item.name, item.sku, item.category, item.quantity, item.unit, item.price,
                 item.reorder_level, item.supplier, item.last_restocked, item.status)

        cursor.execute(sql, values)
        connection.commit()

        item_id = cursor.lastrowid

        # Fetch the created item
        cursor.execute("SELECT * FROM inventory_items WHERE id = %s", (item_id,))
        created_item = cursor.fetchone()

        return created_item
    except Error as e:
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to create item: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.put("/inventory/{item_id}", response_model=InventoryItem)
async def update_inventory_item(item_id: str, updates: dict):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        # Build dynamic update query
        set_parts = []
        values = []
        for key, value in updates.items():
            set_parts.append(f"{key} = %s")
            values.append(value)

        sql = f"UPDATE inventory_items SET {', '.join(set_parts)} WHERE id = %s"
        values.append(item_id)

        cursor.execute(sql, values)
        connection.commit()

        # Fetch updated item
        cursor.execute("SELECT * FROM inventory_items WHERE id = %s", (item_id,))
        updated_item = cursor.fetchone()

        if not updated_item:
            raise HTTPException(status_code=404, detail="Item not found")

        return updated_item
    except Error as e:
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to update item: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.delete("/inventory/{item_id}")
async def delete_inventory_item(item_id: str):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("DELETE FROM inventory_items WHERE id = %s", (item_id,))
        connection.commit()

        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Item not found")

        return {"message": "Item deleted successfully"}
    except Error as e:
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to delete item: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.get("/sales", response_model=List[Sale])
async def get_sales():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM sales")
        sales = cursor.fetchall()
        # Convert database field names to match Pydantic model
        converted_sales = []
        for sale in sales:
            converted_sale = {
                'id': sale['id'],
                'item_id': sale['item_id'],
                'item_name': sale['item_name'],
                'quantity': sale['quantity'],
                'total_price': float(sale['total_price']),
                'date': str(sale['date']),
                'customer': sale['customer']
            }
            converted_sales.append(converted_sale)
        return converted_sales
    except Error as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch sales: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.post("/sales", response_model=Sale)
async def create_sale(sale: SaleCreate):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        sql = """
        INSERT INTO sales (item_id, item_name, quantity, total_price, date, customer)
        VALUES (%s, %s, %s, %s, %s, %s)
        """
        values = (sale.item_id, sale.item_name, sale.quantity, sale.total_price,
                 sale.date, sale.customer)

        cursor.execute(sql, values)
        connection.commit()

        sale_id = cursor.lastrowid

        # Fetch the created sale
        cursor.execute("SELECT * FROM sales WHERE id = %s", (sale_id,))
        created_sale = cursor.fetchone()

        return created_sale
    except Error as e:
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to create sale: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.get("/orders", response_model=List[Order])
async def get_orders():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM orders")
        orders = cursor.fetchall()
        # Convert database field names to match Pydantic model
        converted_orders = []
        for order in orders:
            converted_order = {
                'id': order['id'],
                'item_id': order['item_id'],
                'item_name': order['item_name'],
                'quantity': order['quantity'],
                'supplier': order['supplier'],
                'order_date': str(order['order_date']),
                'expected_date': str(order['expected_date']) if order['expected_date'] else '',
                'status': order['status'],
                'total_cost': float(order['total_cost'])
            }
            converted_orders.append(converted_order)
        return converted_orders
    except Error as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch orders: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.post("/orders", response_model=Order)
async def create_order(order: OrderCreate):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        sql = """
        INSERT INTO orders (item_id, item_name, quantity, supplier, order_date, expected_date, status, total_cost)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        """
        values = (order.item_id, order.item_name, order.quantity, order.supplier,
                 order.order_date, order.expected_date, order.status, order.total_cost)

        cursor.execute(sql, values)
        connection.commit()

        order_id = cursor.lastrowid

        # Fetch the created order
        cursor.execute("SELECT * FROM orders WHERE id = %s", (order_id,))
        created_order = cursor.fetchone()

        return created_order
    except Error as e:
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to create order: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.put("/orders/{order_id}/status", response_model=Order)
async def update_order_status(order_id: str, status_update: OrderStatusUpdate):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("UPDATE orders SET status = %s WHERE id = %s",
                      (status_update.status, order_id))
        connection.commit()

        # Fetch updated order
        cursor.execute("SELECT * FROM orders WHERE id = %s", (order_id,))
        updated_order = cursor.fetchone()

        if not updated_order:
            raise HTTPException(status_code=404, detail="Order not found")

        return updated_order
    except Error as e:
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to update order: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.get("/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats():
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        # Get total items count
        cursor.execute("SELECT COUNT(*) as count FROM inventory_items")
        total_items = cursor.fetchone()[0]

        # Get total value
        cursor.execute("SELECT SUM(price * quantity) as total_value FROM inventory_items")
        total_value = cursor.fetchone()[0] or 0

        # Get low stock items
        cursor.execute("SELECT COUNT(*) as count FROM inventory_items WHERE quantity <= reorder_level OR status = 'Low Stock'")
        low_stock_items = cursor.fetchone()[0]

        # Get today's sales
        from datetime import datetime
        today = datetime.now().strftime('%Y-%m-%d')
        cursor.execute("SELECT SUM(total_price) as today_sales FROM sales WHERE date = %s", (today,))
        today_sales = cursor.fetchone()[0] or 0

        return {
            "totalItems": total_items,
            "totalValue": total_value,
            "lowStockItems": low_stock_items,
            "todaySales": today_sales
        }
    except Error as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch stats: {str(e)}")
    finally:
        cursor.close()
        connection.close()

@app.get("/")
async def root():
    return {"message": "Inventory Management API", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)