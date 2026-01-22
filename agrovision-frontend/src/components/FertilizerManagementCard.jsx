import { useState } from 'react';
import { DollarSign, AlertCircle, Package, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import api from '../services/api';
import { toast } from 'react-toastify';

function FertilizerManagementCard({ crop, ph }) {
  const [fertilizerData, setFertilizerData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchFertilizerData = async () => {
    setLoading(true);
    try {
      const response = await api.post('/fertilizer-management', {
        crop: crop || 'Rice',
        ph: ph || 6.5
      });
      setFertilizerData(response.data);
    } catch (err) {
      console.error('Fertilizer fetch error:', err);
      toast.error('Failed to fetch fertilizer data');
    } finally {
      setLoading(false);
    }
  };

  if (!fertilizerData) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-4 text-purple-600 flex items-center gap-2">
          <Package className="w-6 h-6" />
          Fertilizer Management
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Get detailed cost breakdown and NPK requirements
        </p>
        <button
          onClick={fetchFertilizerData}
          disabled={loading}
          className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 font-semibold"
        >
          {loading ? 'Loading...' : 'Get Fertilizer Analysis'}
        </button>
      </div>
    );
  }

  // Prepare pie chart data
  const pieData = [
    { name: 'Nitrogen', value: fertilizerData.cost_breakdown.nitrogen.total_cost, color: '#10b981' },
    { name: 'Phosphorus', value: fertilizerData.cost_breakdown.phosphorus.total_cost, color: '#3b82f6' },
    { name: 'Potassium', value: fertilizerData.cost_breakdown.potassium.total_cost, color: '#f59e0b' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-4 text-purple-600 flex items-center gap-2">
        <Package className="w-6 h-6" />
        Fertilizer Management - {fertilizerData.crop}
      </h3>

      {/* NPK Requirements */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Nitrogen (N)</p>
          <p className="text-2xl font-bold text-green-600">{fertilizerData.npk_requirements.nitrogen} kg</p>
        </div>
        <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Phosphorus (P)</p>
          <p className="text-2xl font-bold text-blue-600">{fertilizerData.npk_requirements.phosphorus} kg</p>
        </div>
        <div className="bg-yellow-50 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Potassium (K)</p>
          <p className="text-2xl font-bold text-yellow-600">{fertilizerData.npk_requirements.potassium} kg</p>
        </div>
      </div>

      {/* Cost Breakdown Pie Chart */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-2">Cost Distribution</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Total Cost */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:bg-gray-700 p-4 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Cost per Acre</p>
            <p className="text-3xl font-bold text-purple-600">₹{fertilizerData.cost_per_acre}</p>
          </div>
          <DollarSign className="w-12 h-12 text-purple-400" />
        </div>
      </div>

      {/* Recommended Brands */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-3">Recommended Brands</h4>
        <div className="space-y-2">
          <div className="p-3 bg-green-50 dark:bg-gray-700 rounded-lg">
            <p className="font-semibold text-green-700 dark:text-green-400">Nitrogen:</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {fertilizerData.recommended_brands.nitrogen.join(', ')}
            </p>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-gray-700 rounded-lg">
            <p className="font-semibold text-blue-700 dark:text-blue-400">Phosphorus:</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {fertilizerData.recommended_brands.phosphorus.join(', ')}
            </p>
          </div>
          <div className="p-3 bg-yellow-50 dark:bg-gray-700 rounded-lg">
            <p className="font-semibold text-yellow-700 dark:text-yellow-400">Potassium:</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {fertilizerData.recommended_brands.potassium.join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* pH Warning */}
      {!fertilizerData.ph_status.suitable && fertilizerData.ph_status.warning && (
        <div className="bg-orange-50 dark:bg-gray-700 p-4 rounded-lg border-l-4 border-orange-500">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
            <div>
              <p className="font-semibold text-orange-800 dark:text-orange-400">pH Warning</p>
              <p className="text-sm text-orange-700 dark:text-orange-300">{fertilizerData.ph_status.warning}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FertilizerManagementCard;
