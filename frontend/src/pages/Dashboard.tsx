import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  AlertTriangle, 
  PlusCircle, 
  ArrowRight,
  Clock,
  ChevronRight,
  DollarSign,
  Trash2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import type { DailySummary, BestSeller, User, Order } from '../types';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [report, setReport] = useState<{ summary: DailySummary, bestSellers: BestSeller[] } | null>(null);
  const [itemCount, setItemCount] = useState(0);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const isAdmin = user.role === 'admin';

  const fetchData = async () => {
    try {
      const [reportRes, itemsRes, ordersRes] = await Promise.all([
        axios.get('http://localhost:5000/api/reports/daily'),
        axios.get('http://localhost:5000/api/items'),
        axios.get('http://localhost:5000/api/orders/recent')
      ]);
      setReport(reportRes.data);
      setItemCount(itemsRes.data.length);
      setRecentOrders(ordersRes.data);
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVoidOrder = async (orderId: number) => {
    if (!window.confirm('Are you sure you want to void this order? This will restore stock levels.')) return;
    
    try {
      await axios.post(`http://localhost:5000/api/orders/${orderId}/void`);
      fetchData(); // Refresh all data
    } catch (err) {
      alert('Failed to void order');
      console.error(err);
    }
  };

  const stats = [
    { 
      label: "Today's Revenue", 
      value: `₱${(report?.summary.total_revenue || 0).toLocaleString()}`, 
      icon: DollarSign, 
      color: "bg-emerald-500", 
      trend: "+12.5%",
      link: "/admin/reports"
    },
    { 
      label: "Orders Today", 
      value: report?.summary.total_orders || 0, 
      icon: ShoppingBag, 
      color: "bg-indigo-500", 
      trend: "+5.2%",
      link: "/"
    },
    { 
      label: "Low Stock Items", 
      value: itemCount > 0 ? "3" : "0", // Mocked for design, could be dynamic
      icon: AlertTriangle, 
      color: "bg-amber-500", 
      trend: "Critical",
      link: "/admin/inventory"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Hello, {user.username}! 👋
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Here's what's happening in your canteen today.
          </p>
        </div>
        <div className="hidden md:flex gap-3">
          <Link 
            to="/" 
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95"
          >
            <PlusCircle size={20} /> New Order
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <Link 
            key={i} 
            to={stat.link}
            className="group bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 ${stat.color} text-white rounded-2xl shadow-lg`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-xs font-black px-3 py-1 rounded-full ${
                stat.trend === "Critical" ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"
              }`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{stat.label}</p>
            <p className="text-4xl font-black text-slate-900 mt-2">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Best Sellers Section */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <TrendingUp className="text-indigo-600" /> Best Sellers Today
            </h3>
            <Link to="/admin/reports" className="text-indigo-600 font-bold text-sm hover:underline flex items-center gap-1">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="space-y-5">
            {report?.bestSellers.length === 0 ? (
              <p className="text-slate-400 text-center py-10 italic">No sales data available yet.</p>
            ) : (
              report?.bestSellers.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black">
                      #{index + 1}
                    </span>
                    <div>
                      <p className="font-bold text-slate-800">{item.name}</p>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Popular Choice</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-slate-900">{item.sold_count}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Sold</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions / Recent Orders */}
        <div className="space-y-6">
          <div className="bg-indigo-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-200 overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-xl font-black mb-2">Need to add new items?</h3>
              <p className="text-indigo-200 text-sm font-medium mb-6">Manage your menu categories and prices easily.</p>
              <Link 
                to="/admin/items" 
                className="inline-flex items-center gap-2 bg-white text-indigo-900 px-6 py-3 rounded-xl font-black hover:bg-indigo-50 transition-all active:scale-95"
              >
                Go to Menu Management <ArrowRight size={20} />
              </Link>
            </div>
            <PlusCircle className="absolute -right-10 -bottom-10 text-white/10 w-48 h-48 rotate-12" />
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <h3 className="text-xl font-black text-slate-800 flex items-center gap-3 mb-6">
              <Clock className="text-amber-500" /> Recent Orders
            </h3>
            <div className="space-y-4">
              {recentOrders.length === 0 ? (
                <p className="text-slate-400 text-center py-4">No recent orders.</p>
              ) : (
                recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-50 bg-slate-50/50">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-black text-slate-800">Order #{order.id}</p>
                        {order.status === 'voided' && (
                          <span className="text-[10px] font-black bg-red-100 text-red-600 px-2 py-0.5 rounded-full uppercase">Voided</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">
                        {new Date(order.created_at).toLocaleTimeString()} • {order.payment_method} • by {order.username}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-black text-slate-900 text-sm">₱{order.total_amount.toLocaleString()}</p>
                      {isAdmin && order.status === 'completed' && (
                        <button 
                          onClick={() => handleVoidOrder(order.id)}
                          className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                          title="Void Order"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
