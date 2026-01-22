import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Leaf, Activity, TrendingUp, Clock, Sparkles, 
  BarChart3, MessageSquare, AlertCircle 
} from 'lucide-react';
import api from '../services/api';
import LoadingLeaf from '../components/LoadingLeaf';
import { motion } from 'framer-motion';

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalScans: 0,
    healthyScans: 0,
    diseasedScans: 0,
    recentScans: [],
    avgConfidence: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/history?userId=' + user.id);
        const history = response.data.history || response.data || [];
        
        const healthyCount = history.filter(h => 
          (h.disease || h.disease_name || '').toLowerCase().includes('healthy')
        ).length;
        
        const avgConf = history.length > 0
          ? history.reduce((sum, h) => sum + (h.confidence || 0), 0) / history.length
          : 0;

        setStats({
          totalScans: history.length,
          healthyScans: healthyCount,
          diseasedScans: history.length - healthyCount,
          recentScans: history.slice(0, 5),
          avgConfidence: Math.round(avgConf * 100)
        });
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingLeaf size="lg" message="Loading dashboard..." />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-16">
        <div className="inline-block p-8 bg-agro-50 border-2 border-agro-300 rounded-2xl">
          <AlertCircle className="w-16 h-16 text-agro-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-agro-800 mb-2">Please Log In</h2>
          <p className="text-gray-600 mb-4">You need to be logged in to view the dashboard.</p>
          <Link
            to="/login"
            className="inline-block px-8 py-3 bg-gradient-to-r from-agro-500 to-agro-600 text-white rounded-xl font-bold shadow-lg hover:shadow-agro-500/50 transition-all"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="bg-gradient-to-r from-agro-500 to-agro-600 text-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-4xl font-extrabold mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-agro-100 text-lg">Here's your agricultural intelligence overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Leaf className="w-8 h-8" />} title="Total Scans" value={stats.totalScans} color="agro" delay={0} />
        <StatCard icon={<TrendingUp className="w-8 h-8" />} title="Healthy Plants" value={stats.healthyScans} color="green" delay={100} />
        <StatCard icon={<AlertCircle className="w-8 h-8" />} title="Diseases" value={stats.diseasedScans} color="orange" delay={200} />
        <StatCard icon={<Activity className="w-8 h-8" />} title="Avg Confidence" value={stats.avgConfidence + '%'} color="blue" delay={300} />
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-2 border-agro-200">
        <h2 className="text-2xl font-bold mb-6 text-agro-800 dark:text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-agro-600" />Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionCard to="/scan" icon={<Leaf className="w-6 h-6" />} title="Scan Plant" description="Detect diseases" color="agro" />
          <QuickActionCard to="/assistant" icon={<MessageSquare className="w-6 h-6" />} title="AI Assistant" description="Expert advice" color="blue" />
          <QuickActionCard to="/recommendations" icon={<BarChart3 className="w-6 h-6" />} title="Recommendations" description="Crop tips" color="purple" />
          <QuickActionCard to="/history" icon={<Clock className="w-6 h-6" />} title="History" description="Track scans" color="orange" />
        </div>
      </div>
    </div>
  );
}

const StatCard = ({ icon, title, value, color, delay }) => {
  const colors = {
    agro: 'from-agro-50 to-agro-100 border-agro-300 text-agro-600 bg-agro-200',
    green: 'from-green-50 to-green-100 border-green-300 text-green-600 bg-green-200',
    orange: 'from-orange-50 to-orange-100 border-orange-300 text-orange-600 bg-orange-200',
    blue: 'from-blue-50 to-blue-100 border-blue-300 text-blue-600 bg-blue-200'
  };
  const c = colors[color];
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: delay / 1000 }}
      className={'bg-gradient-to-br ' + c + ' p-6 rounded-xl border-2 shadow-lg hover:shadow-xl transition-all'}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 font-medium mb-1">{title}</p>
          <p className="text-3xl font-extrabold">{value}</p>
        </div>
        <div className="p-3 rounded-lg">{icon}</div>
      </div>
    </motion.div>
  );
};

const QuickActionCard = ({ to, icon, title, description, color }) => {
  const c = { 
    agro: 'hover:bg-agro-50 hover:border-agro-500', 
    blue: 'hover:bg-blue-50 hover:border-blue-500', 
    purple: 'hover:bg-purple-50 hover:border-purple-500', 
    orange: 'hover:bg-orange-50 hover:border-orange-500' 
  }[color];
  return (
    <Link to={to} className={'block p-4 bg-white dark:bg-gray-700 border-2 border-gray-200 rounded-xl ' + c + ' transition-all hover:shadow-lg group'}>
      <div className="p-3 bg-gray-100 rounded-lg inline-block mb-3 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="font-bold text-gray-800 dark:text-white mb-1">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{description}</p>
    </Link>
  );
};

export default Dashboard;
