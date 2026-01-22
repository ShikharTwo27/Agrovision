import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Sparkles, Leaf, TrendingUp, DollarSign } from 'lucide-react';
import FertilizerManagementCard from '../components/FertilizerManagementCard';
import PriceMonitoringCard from '../components/PriceMonitoringCard';
import YieldEstimationCard from '../components/YieldEstimationCard';

function ComprehensiveRecommendation() {
  const { user } = useAuth();
  
  // Form states
  const [location, setLocation] = useState('Maharashtra');
  const [temperature, setTemperature] = useState('25');
  const [humidity, setHumidity] = useState('80');
  const [ph, setPh] = useState('6.5');
  const [rainfall, setRainfall] = useState('150');
  const [crop, setCrop] = useState('Rice');
  const [season, setSeason] = useState('Kharif');
  
  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleGetAnalysis = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to access comprehensive analysis.');
      return;
    }
    setShowAnalysis(true);
    toast.success('Analysis loaded! Scroll down to view detailed insights.');
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <Sparkles className="w-16 h-16 text-agro-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Comprehensive Agricultural Analysis</h1>
          <p className="text-gray-600 mb-8">Please log in to access advanced features</p>
          <a 
            href="/login" 
            className="px-6 py-3 bg-agro-500 text-white rounded-lg hover:bg-agro-600 font-semibold"
          >
            Login to Continue
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-12 h-12 text-agro-500" />
          <h1 className="text-4xl font-extrabold text-agro-800 dark:text-white">
            Comprehensive Agricultural Analysis
          </h1>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Get detailed insights on crop yield, market prices, fertilizer costs, and profitability
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-agro-700 dark:text-agro-400 flex items-center gap-2">
          <Leaf className="w-6 h-6" />
          Enter Crop and Environment Details
        </h2>
        
        <form onSubmit={handleGetAnalysis} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Select Crop
              </label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-agro-500 focus:border-agro-500 dark:bg-gray-700"
                required
              >
                <option value="Rice">Rice</option>
                <option value="Wheat">Wheat</option>
                <option value="Maize">Maize</option>
                <option value="Cotton">Cotton</option>
                <option value="Potato">Potato</option>
                <option value="Tomato">Tomato</option>
                <option value="Sugarcane">Sugarcane</option>
                <option value="Soybean">Soybean</option>
                <option value="Groundnut">Groundnut</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Location/State
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Maharashtra"
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-agro-500 focus:border-agro-500 dark:bg-gray-700"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Season
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-agro-500 focus:border-agro-500 dark:bg-gray-700"
                required
              >
                <option value="Kharif">Kharif (Jun-Oct)</option>
                <option value="Rabi">Rabi (Nov-Apr)</option>
                <option value="Zaid">Zaid (Mar-Jun)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Temperature (°C)
              </label>
              <input
                type="number"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-agro-500 focus:border-agro-500 dark:bg-gray-700"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Humidity (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={humidity}
                onChange={(e) => setHumidity(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-agro-500 focus:border-agro-500 dark:bg-gray-700"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Soil pH
              </label>
              <input
                type="number"
                step="0.1"
                value={ph}
                onChange={(e) => setPh(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-agro-500 focus:border-agro-500 dark:bg-gray-700"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Rainfall (mm)
              </label>
              <input
                type="number"
                step="0.1"
                value={rainfall}
                onChange={(e) => setRainfall(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-agro-500 focus:border-agro-500 dark:bg-gray-700"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-8 py-4 bg-gradient-to-r from-agro-500 to-agro-600 text-white text-lg font-bold rounded-xl hover:from-agro-600 hover:to-agro-700 shadow-lg hover:shadow-xl transition-all"
          >
            <span className="flex items-center justify-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Generate Comprehensive Analysis
            </span>
          </button>
        </form>
      </div>

      {/* Analysis Results */}
      {showAnalysis && (
        <div className="space-y-8">
          <div className="text-center py-4">
            <h2 className="text-3xl font-bold text-agro-800 dark:text-white">
              📊 Your Comprehensive Analysis Results
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Based on your inputs, here's what we recommend
            </p>
          </div>

          {/* Grid Layout for Analysis Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Yield Estimation */}
            <YieldEstimationCard
              crop={crop}
              temperature={parseFloat(temperature)}
              humidity={parseFloat(humidity)}
              ph={parseFloat(ph)}
              rainfall={parseFloat(rainfall)}
              season={season}
            />

            {/* Price Monitoring */}
            <PriceMonitoringCard
              crop={crop}
              location={location}
            />

            {/* Fertilizer Management */}
            <FertilizerManagementCard
              crop={crop}
              ph={parseFloat(ph)}
            />

            {/* Quick Stats Card */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold mb-4 text-blue-600 flex items-center gap-2">
                <DollarSign className="w-6 h-6" />
                Quick Summary
              </h3>
              
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Selected Crop</p>
                  <p className="text-2xl font-bold text-agro-600">{crop}</p>
                </div>
                
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                  <p className="text-xl font-bold text-blue-600">{location}</p>
                </div>

                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Season</p>
                  <p className="text-xl font-bold text-purple-600">{season}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-700 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400">Temperature</p>
                    <p className="text-lg font-bold text-orange-600">{temperature}°C</p>
                  </div>
                  <div className="bg-white dark:bg-gray-700 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400">Rainfall</p>
                    <p className="text-lg font-bold text-blue-600">{rainfall}mm</p>
                  </div>
                  <div className="bg-white dark:bg-gray-700 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400">Humidity</p>
                    <p className="text-lg font-bold text-cyan-600">{humidity}%</p>
                  </div>
                  <div className="bg-white dark:bg-gray-700 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400">pH</p>
                    <p className="text-lg font-bold text-green-600">{ph}</p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-green-100 to-blue-100 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    💡 Pro Tip
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    For best results, regularly monitor soil conditions and adjust fertilizer application based on crop growth stages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ComprehensiveRecommendation;
