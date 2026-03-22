import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ShoppingBag, Clock, ShieldCheck, ArrowRight, Star } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <Utensils size={24} />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight">Canteen CMS</span>
          </div>
          <Link 
            to="/login" 
            className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-indigo-100/50 rounded-full blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-black uppercase tracking-widest">
              <Star size={16} fill="currentColor" /> Premium Canteen Management
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Delicious Food, <br />
              <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">Perfectly Managed.</span>
            </h1>
            <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-lg">
              The smartest way to run your school or office canteen. Track sales in ₱ PHP, manage stock in real-time, and keep your customers happy.
            </p>
            <div className="flex gap-4">
              <Link 
                to="/login" 
                className="group flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
              >
                Get Started Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          
          <div className="relative">
             <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-slate-100 rotate-2 relative z-10">
                <div className="flex justify-between items-center mb-6">
                   <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                      <ShoppingBag size={24} />
                   </div>
                   <span className="text-2xl font-black text-slate-900">₱4,250.00</span>
                </div>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Today's Sales</p>
                <div className="mt-8 space-y-4">
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full w-[75%] bg-indigo-600 rounded-full" />
                   </div>
                   <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>Performance</span>
                      <span>+15.2% Increase</span>
                   </div>
                </div>
             </div>
             {/* Decorative element */}
             <div className="absolute -bottom-6 -left-6 bg-amber-400 w-32 h-32 rounded-[2rem] -rotate-12 -z-10 shadow-xl" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Everything you need.</h2>
            <p className="text-slate-500 font-medium text-lg">Powerful features wrapped in a simple design.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-all group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">Fast Checkout</h3>
              <p className="text-slate-500 font-medium leading-relaxed">No more than 3 clicks to complete an order. Keep the line moving fast.</p>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-all group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">Secure & Simple</h3>
              <p className="text-slate-500 font-medium leading-relaxed">Role-based access ensures only the right people see your sales reports.</p>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-amber-200 transition-all group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform">
                <ShoppingBag size={28} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">Inventory Alerts</h3>
              <p className="text-slate-500 font-medium leading-relaxed">Never run out of stock. Get smart alerts when food items are running low.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">
            © 2026 Canteen Management System • Philippine Peso Ready
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
