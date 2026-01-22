import { useEffect, useState } from 'react';
import HistoryCard from '../components/HistoryCard';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../services/api';

// Mock Data
const MOCK_HISTORY_DATA = [
  {
    id: 1,
    date: '2025-05-01',
    plantName: 'Tomato Plant',
    disease: 'Late Blight',
    healthScore: 45,
    imageUrl: 'https://images.unsplash.com/photo-1596707328639-510a7201c134?q=80&w=2070&auto=format&fit=crop',
    trends: [
      { date: '2025-04-20', score: 90 },
      { date: '2025-04-25', score: 75 },
      { date: '2025-05-01', score: 45 },
    ],
  },
  {
    id: 2,
    date: '2025-04-15',
    plantName: 'Potato Crop',
    disease: 'Healthy',
    healthScore: 92,
    imageUrl: 'https://images.unsplash.com/photo-1582216578052-19806b3a0937?q=80&w=2070&auto=format&fit=crop',
    trends: [
      { date: '2025-04-05', score: 95 },
      { date: '2025-04-10', score: 93 },
      { date: '2025-04-15', score: 92 },
    ],
  },
  {
    id: 3,
    date: '2025-03-22',
    plantName: 'Corn Plant',
    disease: 'Common Rust',
    healthScore: 60,
    imageUrl: 'https://images.unsplash.com/photo-1596707328639-510a7201c134?q=80&w=2070&auto=format&fit=crop',
    trends: [
      { date: '2025-03-10', score: 88 },
      { date: '2025-03-18', score: 75 },
      { date: '2025-03-22', score: 60 },
    ],
  },
];

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) {
        setError("Please log in to view your scan history.");
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/history');
        // Transform backend data to match frontend format
        const transformedHistory = response.data.history.map(item => ({
          id: item.id,
          date: item.timestamp.split(' ')[0],
          plantName: item.plant,
          disease: item.disease,
          healthScore: Math.round(item.confidence * 100),
          imageUrl: item.image_path || 'https://images.unsplash.com/photo-1596707328639-510a7201c134?q=80&w=2070&auto=format&fit=crop',
          trends: [] // Could be calculated from multiple scans
        }));
        setHistory(transformedHistory);
      } catch (err) {
        console.error('Error fetching history:', err);
        // Fallback to mock data if backend fails
        setHistory(MOCK_HISTORY_DATA);
        toast.info('Showing sample data');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user]);

  if (loading) {
    return <div className="text-center text-lg mt-8">Loading history...</div>;
  }

  if (error) {
    return <div className="text-center text-lg mt-8 text-red-500">{error}</div>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-center">Your Scan History</h1>
      <p className="text-gray-600 dark:text-gray-300 text-lg text-center max-w-2xl mx-auto">
        Review your past plant scans and track health trends over time.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {history.length > 0 ? (
          history.map(entry => (
            <HistoryCard key={entry.id} entry={entry} />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 mt-12">No scan history found.</div>
        )}
      </div>
    </div>
  );
}

export default History;