import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadLeaf from '../components/UploadLeaf';
import PredictionResult from '../components/PredictionResult';
import { toast } from 'react-toastify';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

// removed plantImage import


function Scan() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleUpload = async (formData) => {
    if (!user) {
      toast.error('You must be logged in to scan a plant.');
      return;
    }

    setResult(null);
    setError('');
    setLoading(true);

    try {
      // Send image to backend for prediction
      const response = await api.post('/predict', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 120000,
      });
      setResult(response.data); // Use backend response
      toast.success('Scan complete!');
    } catch (err) {
      setError('Failed to analyze the image. Please try again.');
      toast.error('Scan failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] w-full px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-extrabold mb-3 text-agro-800 dark:text-white">
            🌿 Plant Disease Scanner
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Upload a clear image of a plant leaf to detect diseases with AI-powered analysis
          </p>
        </div>
        
        {/* Upload Section */}
        <div className="w-full max-w-2xl mb-8">
          <UploadLeaf onUpload={handleUpload} />
        </div>
        
        {/* Results Section */}
        <div className="w-full max-w-2xl">
          <PredictionResult result={result} loading={loading} error={error} />
          {result && !loading && !error && (
            <div className="mt-6 flex justify-center gap-4">
              <button
                className="px-8 py-3 bg-gradient-to-r from-agro-500 to-agro-600 hover:from-agro-600 hover:to-agro-700 text-white font-bold rounded-xl shadow-lg hover:shadow-agro-500/50 transition-all"
                onClick={() => navigate('/report', { state: { reportData: result } })}
              >
                📄 View Detailed Report
              </button>
              <button
                className="px-8 py-3 bg-white dark:bg-gray-800 border-2 border-agro-500 text-agro-700 dark:text-agro-300 font-bold rounded-xl shadow-lg hover:bg-agro-50 dark:hover:bg-gray-700 transition-all"
                onClick={() => window.location.reload()}
              >
                🔄 Scan Another
              </button>
            </div>
          )}
        </div>
      </div>
  );
}

export default Scan;