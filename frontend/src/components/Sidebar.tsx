import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard,
  Utensils, 
  ShoppingCart, 
  Package, 
  BarChart3, 
  LogOut 
} from 'lucide-react';
import type { User } from '../types';

interface SidebarProps {
  user: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  const isAdmin = user?.role === 'admin';

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, show: isAdmin },
    { name: 'POS (Order)', path: isAdmin ? '/order' : '/', icon: ShoppingCart, show: true },
    { name: 'Menu Items', path: '/admin/items', icon: Utensils, show: isAdmin },
    { name: 'Inventory', path: '/admin/inventory', icon: Package, show: isAdmin },
    { name: 'Sales Reports', path: '/admin/reports', icon: BarChart3, show: isAdmin },
  ];

  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Utensils className="text-blue-500" />
          <span>Canteen CMS</span>
        </h1>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">
          {user?.role} Mode
        </p>
      </div>

      <nav className="flex-1 mt-6 px-4 space-y-2">
        {menuItems.filter(item => item.show).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">
            {user?.username.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.username}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-red-600/10 hover:text-red-500 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
