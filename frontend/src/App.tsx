import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import POS from './pages/POS';
import MenuManagement from './pages/MenuManagement';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import type { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('cms_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('cms_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cms_user');
  };

  return (
    <Router>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/home" element={<Home />} />
        
        {/* Login Page */}
        <Route 
          path="/login" 
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" replace />} 
        />

        {/* Protected Routes */}
        <Route element={user ? <Layout user={user} onLogout={handleLogout} /> : <Navigate to="/home" replace />}>
          {user?.role === 'admin' ? (
            <>
              <Route path="/" element={<Dashboard user={user} />} />
              <Route path="/order" element={<POS user={user} />} />
              <Route path="/admin/items" element={<MenuManagement />} />
              <Route path="/admin/inventory" element={<Inventory />} />
              <Route path="/admin/reports" element={<Reports />} />
            </>
          ) : (
            <>
              <Route path="/" element={<POS user={user!} />} />
            </>
          )}
        </Route>
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
