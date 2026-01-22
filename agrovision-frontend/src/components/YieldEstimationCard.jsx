import { useState } from 'react';
import { Sprout, DollarSign, AlertTriangle, TrendingUp, Award } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

function YieldEstimationCard({ crop, temperature, humidity, ph, rainfall, season }) {
  const [yieldData, setYieldData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchYieldEstimation = async () => {
    setLoading(true);
    try {
      const response = await api.post('/yield-estimation', {
        crop: crop || 'Rice',
        temperature: temperature || 25,
        humidity: humidity || 80,
        ph: ph || 6.5,
        rainfall: rainfall || 100,
        season: season || 'Kharif',
        disease_severity: 'healthy'
      });
      setYieldData(response.data);
    } catch (err) {
      console.error('Yield estimation error:', err);
      toast.error('Failed to fetch yield estimation');
    } finally {
      setLoading(false);
    }
  };

  if (!yieldData) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-4 text-orange-600 flex items-center gap-2">
          <Sprout className="w-6 h-6" />
          Yield Estimation
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Get comprehensive yield and profitability analysis
        </p>
        <button
          onClick={fetchYieldEstimation}
          disabled={loading}
          className="w-full px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 font-semibold"
        >
          {loading ? 'Calculating...' : 'Calculate Yield'}
        </button>
      </div>
    );
  }

  const { yield_estimation, financial_projection, season_suitability, risk_assessment } = yieldData;

  // Get risk color
  const getRiskColor = (level) => {
    if (level === 'Low') return 'text-green-600 bg-green-50';
    if (level === 'Moderate') return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  // Get profitability indicator
  const getProfitabilityColor = (margin) => {
    if (margin > 50) return 'text-green-600 bg-green-50';
    if (margin > 25) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-4 text-orange-600 flex items-center gap-2">
        <Sprout className="w-6 h-6" />
        Yield Estimation - {yieldData.crop}
      </h3>

      {/* Yield Estimates */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:bg-gray-700 p-6 rounded-lg mb-6">
        <h4 className="text-lg font-semibold mb-4">Expected Yield (Quintals/Acre)</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Low Estimate</p>
            <p className="text-2xl font-bold text-orange-600">{yield_estimation.low_estimate}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Average</p>
            <p className="text-3xl font-bold text-green-600">{yield_estimation.average_estimate}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">High Estimate</p>
            <p className="text-2xl font-bold text-blue-600">{yield_estimation.high_estimate}</p>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Confidence: <span className="font-bold">{yield_estimation.confidence}%</span>
          </p>
        </div>
      </div>

      {/* Financial Projection */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:bg-gray-700 p-6 rounded-lg mb-6">
        <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5" />
          Financial Projection
        </h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Estimated Revenue:</span>
            <span className="text-xl font-bold text-green-600">₹{financial_projection.estimated_revenue.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Estimated Cost:</span>
            <span className="text-xl font-bold text-orange-600">₹{financial_projection.estimated_cost.toLocaleString()}</span>
          </div>
          <div className="border-t-2 border-gray-300 dark:border-gray-600 pt-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-700 dark:text-gray-300 font-semibold">Estimated Profit:</span>
              <span className={`text-2xl font-bold ${
                financial_projection.estimated_profit > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                ₹{financial_projection.estimated_profit.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Profit Margin:</span>
              <span className={`px-3 py-1 rounded-full font-bold ${getProfitabilityColor(financial_projection.profit_margin_percent)}`}>
                {financial_projection.profit_margin_percent.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Season Suitability */}
      <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded-lg mb-6">
        <h4 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <Award className="w-5 h-5 text-blue-600" />
          Season Suitability
        </h4>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-blue-600">{season_suitability.rating}%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{season_suitability.status}</p>
          </div>
          <div className="w-24 h-24">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path
                className="circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="3"
              />
              <path
                className="circle"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                strokeDasharray={`${season_suitability.rating}, 100`}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Risk Assessment */}
      <div className={`p-4 rounded-lg border-l-4 ${
        risk_assessment.level === 'Low' ? 'border-green-500 bg-green-50' :
        risk_assessment.level === 'Moderate' ? 'border-yellow-500 bg-yellow-50' :
        'border-red-500 bg-red-50'
      } dark:bg-gray-700`}>
        <div className="flex items-start gap-2">
          <AlertTriangle className={`w-5 h-5 mt-0.5 ${
            risk_assessment.level === 'Low' ? 'text-green-600' :
            risk_assessment.level === 'Moderate' ? 'text-yellow-600' :
            'text-red-600'
          }`} />
          <div>
            <p className="font-semibold">Risk Level: {risk_assessment.level} ({risk_assessment.score}/100)</p>
            {risk_assessment.factors && risk_assessment.factors.length > 0 && (
              <ul className="mt-2 space-y-1 text-sm">
                {risk_assessment.factors.map((factor, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-orange-600">•</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Conditions Summary */}
      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <h4 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Based on Conditions:</h4>
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400">
          <p>Temperature: {yieldData.conditions.temperature}°C</p>
          <p>Rainfall: {yieldData.conditions.rainfall}mm</p>
          <p>pH: {yieldData.conditions.ph}</p>
          <p>Season: {yieldData.conditions.season}</p>
        </div>
      </div>
    </div>
  );
}

export default YieldEstimationCard;
