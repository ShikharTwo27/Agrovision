import { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '../services/api';
import { toast } from 'react-toastify';

function PriceMonitoringCard({ crop, location }) {
  const [priceData, setpriceData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPriceData = async () => {
    setLoading(true);
    try {
      const response = await api.post('/price-monitoring', {
        crop: crop || 'Rice',
        location: location || null
      });
      setPriceData(response.data);
    } catch (err) {
      console.error('Price fetch error:', err);
      toast.error('Failed to fetch price data');
    } finally {
      setLoading(false);
    }
  };

  if (!priceData) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-4 text-green-600 flex items-center gap-2">
          <BarChart3 className="w-6 h-6" />
          Price Monitoring
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Get real-time market prices and trends
        </p>
        <button
          onClick={fetchPriceData}
          disabled={loading}
          className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-semibold"
        >
          {loading ? 'Loading...' : 'Get Price Analysis'}
        </button>
      </div>
    );
  }

  const { latest_price, trend, weekly_average, monthly_average } = priceData;

  // Prepare trend icon
  const getTrendIcon = () => {
    if (!trend || !trend.trend) return null;
    
    if (trend.trend === 'rising') {
      return <TrendingUp className="w-6 h-6 text-green-600" />;
    } else if (trend.trend === 'falling') {
      return <TrendingDown className="w-6 h-6 text-red-600" />;
    }
    return <div className="w-6 h-6 text-gray-600">→</div>;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-4 text-green-600 flex items-center gap-2">
        <BarChart3 className="w-6 h-6" />
        Price Monitoring - {priceData.crop}
      </h3>

      {/* Latest Price Card */}
      {latest_price && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:bg-gray-700 p-6 rounded-lg mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Latest Market Price</p>
              <p className="text-4xl font-bold text-green-600">₹{latest_price.modal_price}</p>
              <p className="text-xs text-gray-500">{latest_price.unit}</p>
            </div>
            <DollarSign className="w-16 h-16 text-green-400 opacity-50" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Min Price</p>
              <p className="text-lg font-semibold text-orange-600">₹{latest_price.min_price}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Max Price</p>
              <p className="text-lg font-semibold text-blue-600">₹{latest_price.max_price}</p>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-gray-600 dark:text-gray-300">
            <p><strong>Market:</strong> {latest_price.market}</p>
            <p><strong>Location:</strong> {latest_price.district}, {latest_price.state}</p>
            <p><strong>Date:</strong> {new Date(latest_price.date).toLocaleDateString()}</p>
          </div>
        </div>
      )}

      {/* Price Trend */}
      {trend && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold">Price Trend</h4>
            <div className="flex items-center gap-2">
              {getTrendIcon()}
              <span className={`font-bold ${
                trend.trend === 'rising' ? 'text-green-600' :
                trend.trend === 'falling' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {trend.percent_change > 0 ? '+' : ''}{trend.percent_change}%
              </span>
            </div>
          </div>

          {/* Trend Line Chart */}
          {trend.price_history && trend.price_history.length > 0 && (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trend.price_history}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  formatter={(value) => [`₹${value}`, 'Price']}
                  labelFormatter={(label) => new Date(label).toLocaleDateString()}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Modal Price"
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      )}

      {/* Averages */}
      <div className="grid grid-cols-2 gap-4">
        {weekly_average && (
          <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">7-Day Average</p>
            <p className="text-2xl font-bold text-blue-600">₹{weekly_average.average_price}</p>
            <p className="text-xs text-gray-500 mt-1">
              Range: ₹{weekly_average.min_in_period} - ₹{weekly_average.max_in_period}
            </p>
          </div>
        )}
        {monthly_average && (
          <div className="bg-purple-50 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">30-Day Average</p>
            <p className="text-2xl font-bold text-purple-600">₹{monthly_average.average_price}</p>
            <p className="text-xs text-gray-500 mt-1">
              Range: ₹{monthly_average.min_in_period} - ₹{monthly_average.max_in_period}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PriceMonitoringCard;
