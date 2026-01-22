import { Link } from 'react-router-dom';
import { Leaf, Bot, BarChart2, Sparkles } from 'lucide-react';
import AgroVisionHeroImage from '../assets/agrovision-hero.jpg';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-agro-50 via-white to-agro-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section with Enhanced Agricultural Theme */}
      <header className="relative py-24 px-4 text-center rounded-3xl shadow-2xl overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${AgroVisionHeroImage})` }}>
        {/* Agricultural gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-agro-900/80 via-agro-700/70 to-agro-600/60 backdrop-blur-sm"></div>
        
        {/* Floating leaf particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Leaf className="absolute top-10 left-10 w-8 h-8 text-agro-lime/30 animate-leaf-float" />
          <Leaf className="absolute top-20 right-20 w-6 h-6 text-agro-lime/20 animate-leaf-float" style={{ animationDelay: '1s' }} />
          <Leaf className="absolute bottom-20 left-1/4 w-10 h-10 text-agro-lime/25 animate-leaf-float" style={{ animationDelay: '2s' }} />
          <Sparkles className="absolute top-1/3 right-1/4 w-6 h-6 text-yellow-300/40 animate-pulse" />
        </div>
        
        <div className="relative z-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-agro-500/20 rounded-full border border-agro-lime/30 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-agro-lime" />
            <span className="text-agro-100 text-sm font-semibold">AI-Powered Agricultural Intelligence</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 text-white drop-shadow-2xl">
            AgroVision
          </h1>
          <p className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-agro-lime via-agro-300 to-agro-lime bg-clip-text text-transparent drop-shadow-lg">
            Your Smart Farming Companion
          </p>
          <p className="text-lg sm:text-xl font-light mb-12 text-agro-100 max-w-2xl mx-auto">
            Harnessing the power of AI to help your crops thrive with precision agriculture
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <Link 
              to="/scan" 
              className="group px-10 py-5 rounded-xl font-bold text-lg bg-gradient-to-r from-agro-500 to-agro-600 text-white shadow-2xl hover:shadow-agro-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Leaf className="w-6 h-6 group-hover:animate-wiggle" />
              Scan a Plant
            </Link>
            <Link 
              to="/assistant" 
              className="px-10 py-5 rounded-xl font-bold text-lg bg-white/10 border-2 border-agro-lime text-white shadow-2xl hover:bg-agro-lime hover:text-agro-900 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2"
            >
              <Bot className="w-6 h-6" />
              Talk to AI Assistant
            </Link>
          </div>
        </div>
      </header>

      {/* Features Section with Enhanced Cards */}
      <section className="py-20 px-4">
        <div className="text-center mb-14 animate-fade-in-up">
          <h2 className="text-4xl font-extrabold mb-4 text-agro-800 dark:text-white">
            Powerful Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Advanced AI technology designed specifically for modern agriculture
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <FeatureCard
            icon={<Leaf size={56} className="text-agro-600" />}
            title="Disease Detection"
            description="Upload an image of a plant leaf and our AI will instantly detect diseases across 38+ disease classes, providing detailed health analysis and confidence ratings."
            delay="0"
          />
          <FeatureCard
            icon={<Bot size={56} className="text-agro-500" />}
            title="AI Assistant"
            description="Get real-time, expert advice from our agriculture-focused AI assistant on crop management, pest control, and farming best practices."
            delay="100"
          />
          <FeatureCard
            icon={<BarChart2 size={56} className="text-agro-lime" />}
            title="Smart Recommendations"
            description="Receive personalized recommendations for crops and fertilizers based on your environmental conditions, soil analysis, and historical data."
            delay="200"
          />
        </div>
      </section>

      {/* Why AgroVision Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-agro-50 via-agro-100 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-3xl shadow-2xl mx-4 animate-fade-in-up">
        <h2 className="text-4xl font-extrabold text-center mb-6 text-agro-800 dark:text-white">
          Why Choose AgroVision?
        </h2>
        <p className="text-center text-xl max-w-3xl mx-auto text-gray-700 dark:text-gray-300 mb-10 leading-relaxed">
          We empower farmers and gardeners with accessible, data-driven insights to improve crop yield and health,
          making professional agricultural assistance available to everyone, everywhere.
        </p>
        <div className="flex justify-center">
          <Link 
            to="/about" 
            className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-agro-500 to-agro-600 text-white shadow-xl hover:shadow-agro-500/50 hover:scale-105 transition-all duration-300"
          >
            Learn More About Us
          </Link>
        </div>
      </section>
    </div>
  );
}

const FeatureCard = ({ icon, title, description, delay }) => (
  <div 
    className="group flex flex-col items-center text-center p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border-2 border-agro-200 dark:border-agro-800 hover:border-agro-500 hover:shadow-2xl hover:shadow-agro-200/50 hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="mb-6 p-4 bg-gradient-to-br from-agro-100 to-agro-200 dark:from-agro-900 dark:to-agro-800 rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 text-agro-900 dark:text-white">
      {title}
    </h3>
    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
      {description}
    </p>
  </div>
);

export default Home;