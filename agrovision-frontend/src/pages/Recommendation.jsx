import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../services/api';

function Recommendation() {
  const [cropRecommendations, setCropRecommendations] = useState(null);
  const [fertilizerRecommendation, setFertilizerRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  
  // Form states for crop recommendation
  const [temperature, setTemperature] = useState('25');
  const [humidity, setHumidity] = useState('80');
  const [ph, setPh] = useState('6.5');
  const [rainfall, setRainfall] = useState('200');
  
  // Form state for fertilizer recommendation
  const [selectedCrop, setSelectedCrop] = useState('Rice');

  const handleCropRecommendation = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to get recommendations.');
      return;
    }

    setLoading(true);
    setError(null);
    setCropRecommendations(null);

    try {
      const response = await api.post('/recommend-crop', {
        temperature: parseFloat(temperature),
        humidity: parseFloat(humidity),
        ph: parseFloat(ph),
        rainfall: parseFloat(rainfall)
      });
      setCropRecommendations(response.data);
      toast.success('Crop recommendations generated!');
    } catch (err) {
      setError('Failed to get crop recommendations.');
      toast.error('Failed to get crop recommendations.');
    } finally {
      setLoading(false);
    }
  };

  const handleFertilizerRecommendation = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to get recommendations.');
      return;
    }

    setLoading(true);
    setError(null);
    setFertilizerRecommendation(null);

    try {
      // Use the new /predict-fertilizer endpoint
      const response = await api.post('/predict-fertilizer', {
        crop: selectedCrop
      });
      
      // Transform response to match expected format
      const data = response.data;
      if (data.N !== undefined) {
        // New format from /predict-fertilizer
        setFertilizerRecommendation({
          crop: selectedCrop,
          fertilizer: {
            nitrogen: data.N,
            phosphorus: data.P,
            potassium: data.K,
            ph: data.recommended_pH
          },
          recommendation: `For ${selectedCrop}, use fertilizer with N-P-K ratio of ${data.N}-${data.P}-${data.K} and maintain soil pH around ${data.recommended_pH}.`
        });
      } else {
        // Old format from /recommend-fertilizer
        setFertilizerRecommendation(response.data);
      }
      
      toast.success('Fertilizer recommendation generated!');
    } catch (err) {
      setError('Failed to get fertilizer recommendation.');
      toast.error('Failed to get fertilizer recommendation.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="text-center text-lg mt-8 text-red-500">
        Please log in to access recommendations.
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-center">AI-Powered Recommendations</h1>
      <p className="text-gray-600 dark:text-gray-300 text-lg text-center max-w-2xl mx-auto">
        Get personalized crop and fertilizer recommendations based on your soil and climate conditions.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Crop Recommendation Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-green-600 dark:text-green-400">Crop Recommendation</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Enter your environmental conditions to get crop recommendations
          </p>
          
          <form onSubmit={handleCropRecommendation} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Temperature (°C)</label>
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
              <label className="block text-sm font-medium mb-2">Humidity (%)</label>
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
              <label className="block text-sm font-medium mb-2">pH Level</label>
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
              <label className="block text-sm font-medium mb-2">Rainfall (mm)</label>
              <input
                type="number"
                step="0.1"
                value={rainfall}
                onChange={(e) => setRainfall(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-semibold"
            >
              {loading ? 'Generating...' : 'Get Crop Recommendations'}
            </button>
          </form>

          {cropRecommendations && (
            <div className="mt-6 p-4 bg-green-50 dark:bg-gray-700 rounded-lg">
              <h3 className="font-bold text-lg mb-3">Recommended Crops:</h3>
              <div className="space-y-2">
                {cropRecommendations.recommendations.map((rec, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <span className="font-semibold capitalize">{rec.crop}</span>
                    <span className="text-green-600 dark:text-green-400">{rec.confidence}% match</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Fertilizer Recommendation Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Fertilizer Recommendation</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Select your crop to get optimal fertilizer recommendations
          </p>
          
          <form onSubmit={handleFertilizerRecommendation} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Select Crop</label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                required
              >
                <option value="Rice">Rice</option>
                <option value="Maize">Maize</option>
                <option value="Wheat">Wheat</option>
                <option value="Cotton">Cotton</option>
                <option value="Potato">Potato</option>
                <option value="Tomato">Tomato</option>
                <option value="Banana">Banana</option>
                <option value="Apple">Apple</option>
                <option value="Sugarcane">Sugarcane</option>
                <option value="Cabbage">Cabbage</option>
                <option value="Chickpeas(Channa)">Chickpeas</option>
                <option value="Onion">Onion</option>
                <option value="Garlic">Garlic</option>
              </select>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-semibold"
            >
              {loading ? 'Generating...' : 'Get Fertilizer Recommendation'}
            </button>
          </form>

          {fertilizerRecommendation && (
            <div className="mt-6 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
              <h3 className="font-bold text-lg mb-3">Fertilizer Details for {fertilizerRecommendation.crop}:</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <div className="text-sm text-gray-600 dark:text-gray-400">Nitrogen (N)</div>
                    <div className="text-2xl font-bold text-blue-600">{fertilizerRecommendation.fertilizer.nitrogen}</div>
                  </div>
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <div className="text-sm text-gray-600 dark:text-gray-400">Phosphorus (P)</div>
                    <div className="text-2xl font-bold text-blue-600">{fertilizerRecommendation.fertilizer.phosphorus}</div>
                  </div>
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <div className="text-sm text-gray-600 dark:text-gray-400">Potassium (K)</div>
                    <div className="text-2xl font-bold text-blue-600">{fertilizerRecommendation.fertilizer.potassium}</div>
                  </div>
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <div className="text-sm text-gray-600 dark:text-gray-400">pH Level</div>
                    <div className="text-2xl font-bold text-blue-600">{fertilizerRecommendation.fertilizer.ph}</div>
                  </div>
                </div>
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">{fertilizerRecommendation.recommendation}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="text-center text-red-500 mt-4">{error}</div>
      )}
    </div>
  );
}

export default Recommendation;