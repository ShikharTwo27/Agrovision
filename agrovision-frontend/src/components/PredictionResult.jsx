
import { CheckCircle, XCircle, BarChart, Leaf, AlertTriangle, ShieldCheck, Info } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingLeaf from './LoadingLeaf';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function PredictionResult({ result, loading, error }) {
  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  if (loading) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl text-center border-2 border-agro-300"
      >
        <LoadingLeaf size="lg" message="Analyzing plant health with AI..." />
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Info size={16} />
            <span>Processing image through 38+ disease classes</span>
          </div>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div 
        initial="hidden" 
        animate="visible" 
        variants={cardVariants} 
        className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 text-red-700 dark:text-red-300 p-8 rounded-xl shadow-xl text-center"
      >
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 10 }}
          className="inline-block p-4 bg-red-100 dark:bg-red-900/40 rounded-full mb-4"
        >
          <XCircle size={48} />
        </motion.div>
        <h2 className="text-2xl font-bold mb-2">Analysis Failed</h2>
        <p className="mt-2 text-lg">{error}</p>
        <p className="text-sm mt-3 text-red-600 dark:text-red-400">Please try uploading a different image or try again later.</p>
      </motion.div>
    );
  }

  if (!result) {
    return null;
  }

  // Check if we have new format (with plant, disease, description) or old format
  const hasNewFormat = result.plant && result.disease;
  
  // Handle both old and new formats
  const predictions = result.predictions ? result.predictions : {};
  const isHealthy = hasNewFormat 
    ? result.disease.toLowerCase().includes('healthy')
    : result.isHealthy;
  const healthScore = Math.round(result.confidence * 100);
  const plantName = hasNewFormat ? result.plant : 'Plant';
  const diseaseName = hasNewFormat ? result.disease : (Object.keys(predictions)[0] || 'Unknown');

  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={cardVariants}
        className="space-y-6"
      >
        {/* Main Result Card */}
        <div className={`bg-gradient-to-br ${isHealthy ? 'from-agro-50 to-agro-100' : 'from-orange-50 to-red-50'} dark:bg-gray-800 p-8 rounded-2xl shadow-2xl text-center border-2 ${isHealthy ? 'border-agro-400' : 'border-orange-400'}`}>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="flex items-center justify-center mb-6"
          >
            <div className={`p-6 rounded-full ${isHealthy ? 'bg-agro-100' : 'bg-orange-100'}`}>
              {isHealthy ? (
                <CheckCircle size={64} className="text-agro-600 drop-shadow-lg animate-scale-in" />
              ) : (
                <AlertTriangle size={64} className="text-orange-600 drop-shadow-lg animate-wiggle" />
              )}
            </div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-3xl font-extrabold mb-6 ${isHealthy ? 'text-agro-700' : 'text-orange-700'}`}
          >
            {isHealthy ? '✓ Healthy Plant Detected!' : '⚠️ Disease Detected'}
          </motion.h2>
          
          <div className="mb-6 space-y-4 bg-white/50 dark:bg-gray-900/50 p-6 rounded-xl backdrop-blur-sm">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">Plant Species:</span>
              <span className={`text-lg font-bold ${isHealthy ? 'text-agro-700' : 'text-orange-700'}`}>{plantName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">Condition:</span>
              <span className={`text-lg font-bold ${isHealthy ? 'text-agro-700' : 'text-orange-700'}`}>{diseaseName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">Confidence Score:</span>
              <span className={`text-lg font-bold ${isHealthy ? 'text-agro-700' : 'text-orange-700'}`}>{healthScore}%</span>
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div className="relative">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${healthScore}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                className={`h-full ${isHealthy ? 'bg-gradient-to-r from-agro-500 to-agro-600' : 'bg-gradient-to-r from-orange-500 to-red-500'} shadow-lg`}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-2">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Detailed Information Cards */}
        {hasNewFormat && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Description Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl border-2 border-blue-200 hover:border-blue-400 transition-all hover:shadow-2xl"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mr-3">
                  <Leaf size={24} className="text-blue-600" />
                </div>
                <h3 className="font-bold text-xl text-blue-700 dark:text-blue-400">Description</h3>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{result.description}</p>
            </motion.div>

            {/* Treatment Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl border-2 border-orange-200 hover:border-orange-400 transition-all hover:shadow-2xl"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg mr-3">
                  <BarChart size={24} className="text-orange-600" />
                </div>
                <h3 className="font-bold text-xl text-orange-700 dark:text-orange-400">Treatment</h3>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{result.treatment}</p>
            </motion.div>

            {/* Prevention Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl border-2 border-agro-200 hover:border-agro-400 transition-all hover:shadow-2xl"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-agro-100 dark:bg-agro-900 rounded-lg mr-3">
                  <ShieldCheck size={24} className="text-agro-600" />
                </div>
                <h3 className="font-bold text-xl text-agro-700 dark:text-agro-400">Prevention</h3>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{result.prevention}</p>
            </motion.div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-agro-50 dark:bg-gray-800 p-4 rounded-lg border border-agro-200"
        >
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center flex items-center justify-center gap-2">
            <Info size={16} className="text-agro-600" />
            <span>AI-powered analysis trained on 38+ plant disease classes • For best results, upload clear, well-lit leaf images</span>
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default PredictionResult;
