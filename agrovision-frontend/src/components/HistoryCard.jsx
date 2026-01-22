import { FileText, Calendar, TrendingUp, TrendingDown, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

function HistoryCard({ entry, onDelete }) {
  const { id, date, plantName, disease, healthScore, imageUrl } = entry;
  const isHealthy = healthScore > 75;
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this scan history?')) {
      return;
    }

    setIsDeleting(true);
    try {
      await api.delete(`/history/${id}`);
      toast.success('History item deleted successfully');
      if (onDelete) {
        onDelete(id);
      }
    } catch (err) {
      console.error('Delete error:', err);
      toast.error('Failed to delete history item');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02] relative">
      <Link to={`/report`} state={{ reportData: entry }}>
        <img src={imageUrl} alt={plantName} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="text-xl font-bold mb-1">{plantName}</h3>
          <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-2">
            <Calendar size={16} className="mr-1" />
            <span>{new Date(date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center mb-2">
            {isHealthy ? (
              <div className="flex items-center text-green-600 dark:text-green-400">
                <TrendingUp size={20} className="mr-1" />
                <span className="font-semibold">Healthy</span>
              </div>
            ) : (
              <div className="flex items-center text-red-600 dark:text-red-400">
                <TrendingDown size={20} className="mr-1" />
                <span className="font-semibold">{disease}</span>
              </div>
            )}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Health Score: <span className="font-bold">{healthScore}%</span>
          </p>
        </div>
      </Link>
      
      {/* Delete Button */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed z-10"
        title="Delete this scan"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default HistoryCard;