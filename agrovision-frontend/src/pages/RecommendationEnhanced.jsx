import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../services/api';
import { Sparkles, Leaf, Droplet, TestTube, AlertTriangle, Sun } from 'lucide-react';

function RecommendationEnhanced() {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  
  // Form states
  const [location, setLocation] = useState('');
  const [temperature, setTemperature] = useState('25');
  const [humidity, setHumidity] = useState('70');
  const [ph, setPh] = useState('6.5');
  const [rainfall, setRainfall] = useState('150');
  const [crop, setCrop] = useState('');
  const [disease, setDisease] = useState('');

  const handleGetRecommendations = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to get recommendations.');
      return;
    }

    setLoading(true);
    setRecommendations(null);

    try {
      const response = await api.post('/recommendations', {
        location: location || 'Unknown',
        temperature: parseFloat(temperature),
        humidity: parseFloat(humidity),
        ph: parseFloat(ph),
        rainfall: parseFloat(rainfall),
        crop: crop || '',
        disease: disease || ''
      });
      
      setRecommendations(response.data.recommendations);
      toast.success('Comprehensive recommendations generated!');
    } catch (err) {
      console.error('Recommendations error:', err);
      toast.error('Failed to get recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="text-center text-lg mt-8 text-red-500">
        Please log in to access personalized recommendations.
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">🌾 Personalized Farm Advisor</h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
          Get comprehensive AI-powered recommendations for crops, fertilizers, pest control, and weather-based farming tips
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Sparkles className="text-green-500" />
          Enter Your Farm Conditions
        </h2>
        
        <form onSubmit={handleGetRecommendations} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Location (Optional)</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Punjab, Maharashtra"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Temperature (°C) *</label>
            <input
              type="number"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Humidity (%) *</label>
            <input
              type="number"
              step="0.1"
              value={humidity}
              onChange={(e) => setHumidity(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Soil pH *</label>
            <input
              type="number"
              step="0.1"
              value={ph}
              onChange={(e) => setPh(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Rainfall (mm) *</label>
            <input
              type="number"
              step="0.1"
              value={rainfall}
              onChange={(e) => setRainfall(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Current Crop (Optional)</label>
            <input
              type="text"
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              placeholder="e.g., Rice, Wheat"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600"
            />
          </div>
          
          <div className="md:col-span-2 lg:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 disabled:bg-gray-400 font-semibold text-lg shadow-lg"
            >
              {loading ? 'Analyzing...' : '🚀 Get Personalized Recommendations'}
            </button>
          </div>
        </form>
      </div>

      {/* Recommendations Display */}
      {recommendations && (
        <div className="space-y-6">
          {/* Crop Recommendations */}
          {recommendations.crop_recommendations && (
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Leaf className="text-green-600" />
                Recommended Crops for Your Conditions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendations.crop_recommendations.map((rec, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-lg font-bold capitalize">{rec.crop}</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        rec.suitability === 'High' ? 'bg-green-200 text-green-800' :
                        rec.suitability === 'Medium' ? 'bg-yellow-200 text-yellow-800' :
                        'bg-orange-200 text-orange-800'
                      }`}>
                        {rec.suitability}
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-green-600">{rec.confidence}%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Match Score</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fertilizer Recommendations */}
          {recommendations.fertilizer && (
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <TestTube className="text-blue-600" />
                Fertilizer Recommendations
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Nitrogen (N)</div>
                  <div className="text-3xl font-bold text-blue-600">{recommendations.fertilizer.nitrogen}</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Phosphorus (P)</div>
                  <div className="text-3xl font-bold text-blue-600">{recommendations.fertilizer.phosphorus}</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Potassium (K)</div>
                  <div className="text-3xl font-bold text-blue-600">{recommendations.fertilizer.potassium}</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">pH Level</div>
                  <div className="text-3xl font-bold text-blue-600">{recommendations.fertilizer.ph}</div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {recommendations.fertilizer.recommendation}
                </p>
              </div>
            </div>
          )}

          {/* Soil Compatibility */}
          {recommendations.soil_compatibility && (
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Droplet className="text-amber-600" />
                Soil Health Analysis
              </h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-lg font-semibold">pH Status:</span>
                  <span className={`px-4 py-2 rounded-full font-bold ${
                    recommendations.soil_compatibility.ph_status === 'Optimal' ? 'bg-green-200 text-green-800' :
                    recommendations.soil_compatibility.ph_status === 'Acidic' ? 'bg-red-200 text-red-800' :
                    'bg-blue-200 text-blue-800'
                  }`}>
                    {recommendations.soil_compatibility.ph_status}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{recommendations.soil_compatibility.advice}</p>
              </div>
            </div>
          )}

          {/* Weather Tips */}
          {recommendations.weather_tips && recommendations.weather_tips.length > 0 && (
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sun className="text-orange-600" />
                Weather-Based Farming Tips
              </h3>
              <div className="space-y-3">
                {recommendations.weather_tips.map((tip, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-start gap-3">
                    <div className="text-orange-500 mt-1">💡</div>
                    <p className="text-gray-700 dark:text-gray-300 flex-1">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pest Alerts */}
          {recommendations.pest_alerts && recommendations.pest_alerts.length > 0 && (
            <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="text-red-600" />
                Pest Control Alerts
              </h3>
              <div className="space-y-3">
                {recommendations.pest_alerts.map((alert, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-start gap-3 border-l-4 border-red-500">
                    <div className="text-red-500 mt-1">⚠️</div>
                    <p className="text-gray-700 dark:text-gray-300 flex-1">{alert}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Explanation */}
          {recommendations.ai_explanation && (
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="text-purple-600" />
                AI Expert Advice
              </h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {recommendations.ai_explanation}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default RecommendationEnhanced;
