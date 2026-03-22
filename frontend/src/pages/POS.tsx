import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Minus, 
  ShoppingCart, 
  Trash2, 
  ChevronRight, 
  CheckCircle2, 
  CreditCard, 
  Banknote
} from 'lucide-react';
import axios from 'axios';
import type { Item, CartItem, User } from '../types';

interface POSProps {
  user: User;
}

const POS: React.FC<POSProps> = ({ user }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [category, setCategory] = useState<'all' | 'meals' | 'drinks' | 'snacks'>('all');
  const [loading, setLoading] = useState(true);
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'cashless'>('cash');
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/items');
      setItems(response.data);
    } catch (err) {
      console.error('Failed to fetch items', err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (item: Item) => {
    if (item.stock_level <= 0) return;

    setCart(prevCart => {
      const existing = prevCart.find(i => i.id === item.id);
      if (existing) {
        if (existing.quantity >= item.stock_level) return prevCart;
        return prevCart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prevCart => prevCart.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: number, delta: number) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === itemId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        if (newQty > item.stock_level) return item;
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    try {
      await axios.post('http://localhost:5000/api/orders', {
        user_id: user.id,
        items: cart.map(i => ({ id: i.id, quantity: i.quantity, price: i.price })),
        total_amount: total,
        payment_method: paymentMethod
      });
      setOrderSuccess(true);
      setCart([]);
      setCheckoutModal(false);
      fetchItems(); // Refresh stock
      setTimeout(() => setOrderSuccess(false), 3000);
    } catch {
      alert('Checkout failed. Please try again.');
    }
  };

  const filteredItems = items.filter(item => 
    (category === 'all' || item.category === category) && item.is_available
  );

  const categories = [
    { id: 'all', label: 'All Items', color: 'bg-gray-100 text-gray-800' },
    { id: 'meals', label: 'Meals', color: 'bg-green-100 text-green-800 border-green-200' },
    { id: 'drinks', label: 'Drinks', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    { id: 'snacks', label: 'Snacks', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">New Order</h2>
          <p className="text-gray-500 text-sm">Select items to add to the cart</p>
        </div>
        {orderSuccess && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg flex items-center gap-2 animate-bounce">
            <CheckCircle2 size={20} />
            <span className="font-semibold">Order placed successfully!</span>
          </div>
        )}
      </div>

      <div className="flex gap-6 h-full overflow-hidden">
        {/* Items Section */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Categories */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id as typeof category)}
                className={`px-6 py-2 rounded-xl border-2 transition-all whitespace-nowrap font-semibold ${
                  category === cat.id 
                    ? `${cat.color} border-blue-500 shadow-md transform scale-105` 
                    : 'bg-white border-transparent text-gray-500 hover:border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pr-2">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => addToCart(item)}
                  disabled={item.stock_level <= 0}
                  className={`relative group bg-white rounded-2xl shadow-sm border-2 transition-all text-left flex flex-col overflow-hidden h-64 ${
                    item.stock_level <= 0 
                      ? 'opacity-50 grayscale cursor-not-allowed border-gray-100' 
                      : 'border-transparent hover:border-blue-400 hover:shadow-lg active:scale-95'
                  }`}
                >
                  {/* Image Section */}
                  <div className="h-32 w-full overflow-hidden bg-gray-100 relative">
                    {item.image_url ? (
                      <img 
                        src={item.image_url} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                         <Plus size={32} strokeWidth={1} />
                      </div>
                    )}
                    <div className="absolute top-2 left-2">
                       <span className={`px-2 py-1 rounded-lg text-[10px] uppercase font-bold tracking-wider shadow-sm backdrop-blur-md ${
                        item.category === 'meals' ? 'bg-emerald-500/80 text-white' :
                        item.category === 'drinks' ? 'bg-sky-500/80 text-white' :
                        'bg-amber-500/80 text-white'
                      }`}>
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stock: {item.stock_level}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug">{item.name}</h3>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xl font-black text-indigo-600">₱{item.price.toLocaleString()}</span>
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <Plus size={18} />
                      </div>
                    </div>
                  </div>

                  {item.stock_level <= 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[1px] z-10">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg">Out of Stock</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Cart Section */}
        <div className="w-96 bg-white rounded-2xl shadow-xl flex flex-col border border-gray-100 overflow-hidden">
          <div className="p-6 border-b bg-gray-50 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <ShoppingCart size={20} className="text-blue-600" />
              Current Order
            </h3>
            <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs font-bold">
              {cart.reduce((sum, i) => sum + i.quantity, 0)} items
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                  <ShoppingCart size={32} />
                </div>
                <p className="text-sm font-medium">Cart is empty</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="bg-gray-50 p-3 rounded-xl flex items-center gap-3">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-800 leading-tight">{item.name}</h4>
                    <p className="text-xs text-blue-600 font-bold mt-0.5">₱{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white rounded-lg p-1 border shadow-sm">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-6 bg-gray-900 text-white rounded-t-3xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-400 font-medium">Total Amount</span>
              <span className="text-2xl font-extrabold text-blue-400">₱{total.toLocaleString()}</span>
            </div>
            <button
              onClick={() => cart.length > 0 && setCheckoutModal(true)}
              disabled={cart.length === 0}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                cart.length > 0 
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40' 
                  : 'bg-gray-800 text-gray-500 cursor-not-allowed'
              }`}
            >
              Checkout <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {checkoutModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-8 text-center border-b border-gray-100">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Finalize Payment</h3>
              <p className="text-gray-500">Choose a payment method for this order</p>
            </div>

            <div className="p-8 space-y-6">
              <div className="flex justify-between text-lg font-medium text-gray-600 border-b pb-4">
                <span>Payable Amount</span>
                <span className="text-2xl font-extrabold text-gray-900">₱{total.toLocaleString()}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                    paymentMethod === 'cash' 
                      ? 'border-blue-600 bg-blue-50 text-blue-600' 
                      : 'border-gray-100 hover:border-gray-200 text-gray-500'
                  }`}
                >
                  <Banknote size={24} />
                  <span className="font-bold">Cash</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('cashless')}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                    paymentMethod === 'cashless' 
                      ? 'border-blue-600 bg-blue-50 text-blue-600' 
                      : 'border-gray-100 hover:border-gray-200 text-gray-500'
                  }`}
                >
                  <CreditCard size={24} />
                  <span className="font-bold">Cashless</span>
                </button>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setCheckoutModal(false)}
                  className="flex-1 py-4 border-2 border-gray-100 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all"
                >
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default POS;
