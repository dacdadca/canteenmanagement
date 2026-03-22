import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, DollarSign, Award } from 'lucide-react';
import axios from 'axios';
import type { DailySummary, BestSeller } from '../types';

const Reports: React.FC = () => {
  const [report, setReport] = useState<{ summary: DailySummary, bestSellers: BestSeller[] } | null>(null);

  useEffect(() => {
    const fetchReport = async () => {
      const response = await axios.get('http://localhost:5000/api/reports/daily');
      setReport(response.data);
    };
    fetchReport();
  }, []);

  if (!report) return <div>Loading reports...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Sales Reports</h2>
        <p className="text-gray-500 text-sm">Today's business performance overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-3xl text-white shadow-xl shadow-blue-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-white/10 rounded-2xl">
              <DollarSign size={24} />
            </div>
            <TrendingUp size={24} className="text-blue-200" />
          </div>
          <p className="text-blue-100 font-medium">Today's Revenue</p>
          <p className="text-4xl font-extrabold mt-1">₱{(report.summary.total_revenue || 0).toLocaleString()}</p>
          <div className="mt-6 pt-6 border-t border-white/10 flex justify-between">
            <span className="text-blue-100">Total Orders</span>
            <span className="font-bold">{report.summary.total_orders}</span>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
              <Award size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Best Sellers</h3>
          </div>
          <div className="space-y-4">
            {report.bestSellers.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No sales yet today</p>
            ) : (
              report.bestSellers.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                      index === 0 ? 'bg-yellow-100 text-yellow-700' :
                      index === 1 ? 'bg-gray-100 text-gray-600' :
                      'bg-orange-50 text-orange-600'
                    }`}>
                      #{index + 1}
                    </span>
                    <span className="font-bold text-gray-700">{item.name}</span>
                  </div>
                  <span className="bg-gray-50 px-3 py-1 rounded-full text-xs font-bold text-gray-500">
                    {item.sold_count} sold
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <BarChart3 size={20} className="text-blue-600" />
          Quick Statistics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-center">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Avg. Order Value</p>
            <p className="text-2xl font-extrabold text-gray-800">
              ₱{report.summary.total_orders > 0 
                ? (report.summary.total_revenue / report.summary.total_orders).toLocaleString() 
                : '0'}
            </p>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-center">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Peak Items Sold</p>
            <p className="text-2xl font-extrabold text-gray-800">
              {report.bestSellers[0]?.sold_count || 0}
            </p>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-center">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Active Categories</p>
            <p className="text-2xl font-extrabold text-gray-800">3</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
