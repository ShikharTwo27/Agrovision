import { Leaf, Info, Lightbulb } from 'lucide-react';

function RecommendationCard({ recommendation }) {
  const { title, description, category, details } = recommendation;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
      <div className="p-6">
        <div className="flex items-center mb-4 text-green-600 dark:text-green-400">
          {category === 'crop' && <Leaf size={28} />}
          {category === 'fertilizer' && <Lightbulb size={28} />}
          <span className="ml-2 text-lg font-semibold">{title}</span>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{description}</p>
        <div className="space-y-2 text-sm text-gray-700 dark:text-gray-200">
          {details.map((detail, index) => (
            <div key={index} className="flex items-start">
              <Info size={16} className="text-green-500 flex-shrink-0 mt-1 mr-2" />
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RecommendationCard;