import { useEffect, useState } from 'react';
import HistoryCard from '../components/HistoryCard';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../services/api';
import { Search, Filter, Calendar, Leaf, TrendingUp, TrendingDown } from 'lucide-react';
import LoadingLeaf from '../components/LoadingLeaf';
import SkeletonLoader from '../components/SkeletonLoader';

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
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all, healthy, diseased
  const [sortBy, setSortBy] = useState('date'); // date, plant, confidence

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
        // Fetch history from backend
        const response = await api.get(`/history?userId=${user.id}`);
        const historyData = response.data.history || response.data || [];
        
        // Normalize data fields for consistency
        const normalizedData = historyData.map(item => ({
          id: item.id,
          date: item.timestamp || item.date,
          plantName: item.plant_name || item.plantName || item.plant || 'Unknown',
          disease: item.disease_name || item.disease || 'Unknown',
          healthScore: item.health_score || item.healthScore || 0,
          imageUrl: item.imageUrl || item.image_path || '',
          confidence: item.confidence || 0,
          timestamp: item.timestamp || item.date
        }));
        
        setHistory(normalizedData);
        setFilteredHistory(normalizedData);
      } catch (err) {
        console.error('History fetch error:', err);
        setError('Failed to fetch history.');
        toast.error('Failed to fetch history.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user]);

  // Apply filters and search
  useEffect(() => {
    let filtered = [...history];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(entry => 
        entry.plantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.disease.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(entry => {
        const isHealthy = entry.disease.toLowerCase().includes('healthy');
        return filterStatus === 'healthy' ? isHealthy : !isHealthy;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'plant') {
        return a.plantName.localeCompare(b.plantName);
      } else if (sortBy === 'confidence') {
        return b.confidence - a.confidence;
      }
      return 0;
    });

    setFilteredHistory(filtered);
  }, [history, searchTerm, filterStatus, sortBy]);

  // Calculate statistics
  const stats = {
    total: history.length,
    healthy: history.filter(h => h.disease.toLowerCase().includes('healthy')).length,
    diseased: history.filter(h => !h.disease.toLowerCase().includes('healthy')).length,
    avgConfidence: history.length > 0 
      ? Math.round(history.reduce((sum, h) => sum + h.confidence, 0) / history.length * 100)
      : 0
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="text-center">
          <LoadingLeaf size="lg" message="Loading your scan history..." />
        </div>
        <SkeletonLoader type="history" count={3} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-12">
        <div className="inline-block p-8 bg-red-50 border-2 border-red-300 rounded-2xl">
          <p className="text-red-600 text-lg font-semibold mb-2">{error}</p>
          <p className="text-sm text-gray-600">Please try logging in again or contact support.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-agro-800 dark:text-white mb-3">
          📊 Scan History
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
          Review your past plant scans and track health trends over time
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-agro-50 to-agro-100 p-6 rounded-xl border-2 border-agro-300 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Scans</p>
              <p className="text-3xl font-bold text-agro-700">{stats.total}</p>
            </div>
            <div className="p-3 bg-agro-200 rounded-lg">
              <Leaf className="w-8 h-8 text-agro-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border-2 border-green-300 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Healthy Plants</p>
              <p className="text-3xl font-bold text-green-700">{stats.healthy}</p>
            </div>
            <div className="p-3 bg-green-200 rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border-2 border-orange-300 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Diseased Plants</p>
              <p className="text-3xl font-bold text-orange-700">{stats.diseased}</p>
            </div>
            <div className="p-3 bg-orange-200 rounded-lg">
              <TrendingDown className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-2 border-blue-300 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg Confidence</p>
              <p className="text-3xl font-bold text-blue-700">{stats.avgConfidence}%</p>
            </div>
            <div className="p-3 bg-blue-200 rounded-lg">
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-2 border-agro-200">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by plant name or disease..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-500 bg-gray-50 dark:bg-gray-700"
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                filterStatus === 'all'
                  ? 'bg-agro-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus('healthy')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                filterStatus === 'healthy'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
              }`}
            >
              Healthy
            </button>
            <button
              onClick={() => setFilterStatus('diseased')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                filterStatus === 'diseased'
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
              }`}
            >
              Diseased
            </button>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-500 bg-gray-50 dark:bg-gray-700 font-medium"
          >
            <option value="date">Sort by Date</option>
            <option value="plant">Sort by Plant</option>
            <option value="confidence">Sort by Confidence</option>
          </select>
        </div>
      </div>

      {/* History Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHistory.length > 0 ? (
          filteredHistory.map(entry => (
            <HistoryCard 
              key={entry.id} 
              entry={entry} 
              onDelete={(deletedId) => {
                // Remove from both history and filtered history
                setHistory(prev => prev.filter(item => item.id !== deletedId));
                setFilteredHistory(prev => prev.filter(item => item.id !== deletedId));
              }}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="inline-block p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl border-2 border-gray-200">
              <Leaf className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
                {searchTerm || filterStatus !== 'all' 
                  ? 'No results found. Try adjusting your filters.' 
                  : 'No scan history yet. Start by scanning a plant!'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default History;