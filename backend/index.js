const express = require('express');
const cors = require('cors');
const { db, initDb } = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Database
initDb();

// Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend is running' });
});

// --- AUTH ---
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    console.log('Login attempt:', { username, password });
    // Use LOWER() for case-insensitive username comparison
    const user = db.prepare('SELECT * FROM users WHERE LOWER(username) = LOWER(?) AND password = ?').get(username, password);
    
    if (user) {
        console.log('Login successful for user:', user.username);
        res.json({ id: user.id, username: user.username, role: user.role });
    } else {
        console.log('Login failed for username:', username);
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

// --- ITEMS ---
app.get('/api/items', (req, res) => {
    const items = db.prepare('SELECT * FROM items').all();
    res.json(items);
});

app.post('/api/items', (req, res) => {
    const { name, category, price, stock_level, image_url } = req.body;
    try {
        const info = db.prepare('INSERT INTO items (name, category, price, stock_level, image_url) VALUES (?, ?, ?, ?, ?)')
            .run(name, category, price, stock_level, image_url);
        res.json({ id: info.lastInsertRowid, name, category, price, stock_level, image_url });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/items/:id', (req, res) => {
    const { id } = req.params;
    const { name, category, price, stock_level, is_available, image_url } = req.body;
    try {
        db.prepare('UPDATE items SET name = ?, category = ?, price = ?, stock_level = ?, is_available = ?, image_url = ? WHERE id = ?')
            .run(name, category, price, stock_level, is_available ? 1 : 0, image_url, id);
        res.json({ message: 'Item updated successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/items/:id', (req, res) => {
    const { id } = req.params;
    try {
        db.prepare('DELETE FROM items WHERE id = ?').run(id);
        res.json({ message: 'Item deleted successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// --- ORDERS ---
app.get('/api/orders/recent', (req, res) => {
    const orders = db.prepare(`
        SELECT o.*, u.username 
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC 
        LIMIT 10
    `).all();
    res.json(orders);
});

app.post('/api/orders/:id/void', (req, res) => {
    const { id } = req.params;
    
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.status === 'voided') return res.status(400).json({ error: 'Order already voided' });

    const orderItems = db.prepare('SELECT item_id, quantity FROM order_items WHERE order_id = ?').all(id);

    const transaction = db.transaction(() => {
        db.prepare("UPDATE orders SET status = 'voided', voided_at = CURRENT_TIMESTAMP WHERE id = ?").run(id);
        
        const updateStock = db.prepare('UPDATE items SET stock_level = stock_level + ? WHERE id = ?');
        for (const item of orderItems) {
            updateStock.run(item.quantity, item.item_id);
        }
    });

    try {
        transaction();
        res.json({ message: 'Order voided successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.post('/api/orders', (req, res) => {
    const { user_id, items, total_amount, payment_method } = req.body;
    
    // items should be [{ id: 1, quantity: 2, price: 5.5 }, ...]
    
    const transaction = db.transaction(() => {
        const orderInfo = db.prepare('INSERT INTO orders (user_id, total_amount, payment_method) VALUES (?, ?, ?)')
            .run(user_id, total_amount, payment_method);
        const orderId = orderInfo.lastInsertRowid;
        
        const insertOrderItem = db.prepare('INSERT INTO order_items (order_id, item_id, quantity, unit_price) VALUES (?, ?, ?, ?)');
        const updateStock = db.prepare('UPDATE items SET stock_level = stock_level - ? WHERE id = ?');
        
        for (const item of items) {
            insertOrderItem.run(orderId, item.id, item.quantity, item.price);
            updateStock.run(item.quantity, item.id);
        }
        
        return orderId;
    });
    
    try {
        const orderId = transaction();
        res.json({ id: orderId, message: 'Order created successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// --- REPORTS ---
app.get('/api/reports/daily', (req, res) => {
    const summary = db.prepare(`
        SELECT 
            COUNT(*) as total_orders, 
            SUM(total_amount) as total_revenue
        FROM orders 
        WHERE date(created_at) = date('now') AND status = 'completed'
    `).get();
    
    const bestSellers = db.prepare(`
        SELECT i.name, SUM(oi.quantity) as sold_count
        FROM order_items oi
        JOIN items i ON oi.item_id = i.id
        JOIN orders o ON oi.order_id = o.id
        WHERE o.status = 'completed'
        GROUP BY oi.item_id
        ORDER BY sold_count DESC
        LIMIT 5
    `).all();
    
    res.json({ summary, bestSellers });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
