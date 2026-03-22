const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const db = new Database(path.join(__dirname, 'canteen.db'));

// Enable foreign keys
db.pragma('foreign_keys = ON');

function initDb() {
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('admin', 'cashier'))
        );

        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL CHECK(category IN ('meals', 'drinks', 'snacks')),
            price REAL NOT NULL,
            stock_level INTEGER DEFAULT 0,
            is_available BOOLEAN DEFAULT 1,
            image_url TEXT
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            total_amount REAL NOT NULL,
            payment_method TEXT NOT NULL CHECK(payment_method IN ('cash', 'cashless')),
            status TEXT DEFAULT 'completed' CHECK(status IN ('completed', 'voided')),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            voided_at DATETIME,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            item_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            unit_price REAL NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id),
            FOREIGN KEY (item_id) REFERENCES items(id)
        );
    `);

    // Seed initial data if empty
    const usersCount = db.prepare('SELECT count(*) as count FROM users').get();
    if (usersCount.count === 0) {
        const salt = bcrypt.genSaltSync(10);
        const adminHash = bcrypt.hashSync('admin123', salt);
        const cashierHash = bcrypt.hashSync('cashier123', salt);

        db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run('admin', adminHash, 'admin');
        db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run('cashier', cashierHash, 'cashier');
    }
        const cashierHash = bcrypt.hashSync('cashier123', salt);

        db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run('admin', adminHash, 'admin');
        db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run('cashier', cashierHash, 'cashier');
    }

    const itemsCount = db.prepare('SELECT count(*) as count FROM items').get();
    if (itemsCount.count === 0) {
        const insertItem = db.prepare('INSERT INTO items (name, category, price, stock_level, image_url) VALUES (?, ?, ?, ?, ?)');
        insertItem.run('Burger', 'meals', 60.0, 20, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=200');
        insertItem.run('Pizza Slice', 'meals', 45.0, 15, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=200');
        insertItem.run('Coke', 'drinks', 20.0, 50, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200');
        insertItem.run('Orange Juice', 'drinks', 25.0, 30, 'https://images.unsplash.com/photo-1600271886382-d63abc0551bc?auto=format&fit=crop&q=80&w=200');
        insertItem.run('Chips', 'snacks', 15.0, 40, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=200');
        insertItem.run('Cookies', 'snacks', 10.0, 60, 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=200');
    }
}

module.exports = {
    db,
    initDb
};
