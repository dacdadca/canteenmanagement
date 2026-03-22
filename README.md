# Canteen Management System (CMS)

A simple, user-friendly Canteen Management System built with React, Node.js, and SQLite.

## Features
- **POS Screen:** Quick order taking with category filters and cart management.
- **Menu Management:** CRUD operations for food and drink items.
- **Inventory Tracking:** Monitor stock levels with low-stock alerts.
- **Sales Reports:** Daily revenue summary and best-selling items.
- **User Roles:** Admin (Full access) and Cashier (POS only).

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Lucide React.
- **Backend:** Node.js, Express, Better-sqlite3 (SQLite).

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Run the Application

You need to run both the backend and frontend.

**Start Backend:**
```bash
cd backend
npm run dev
```
The server will run on `http://localhost:5000`.

**Start Frontend:**
```bash
cd frontend
npm run dev
```
The app will be available at `http://localhost:5173`.

### 3. Demo Credentials
- **Admin:** `admin` / `admin123`
- **Cashier:** `cashier` / `cashier123`

## Implementation Details
- **Database:** SQLite (stored in `backend/canteen.db`).
- **Styling:** Tailwind CSS with a "Mobile-first/Touch-friendly" approach.
- **Validation:** Basic stock validation prevents ordering out-of-stock items.
