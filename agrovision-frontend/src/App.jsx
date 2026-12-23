import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import BackendStatusBanner from './components/BackendStatusBanner';
import Footer from './components/Footer';
import Home from './pages/Home';
import Scan from './pages/Scan';
import Assistant from './pages/Assistant';
import Recommendation from './pages/Recommendation';
import RecommendationEnhanced from './pages/RecommendationEnhanced';
import ComprehensiveRecommendation from './pages/ComprehensiveRecommendation';
import History from './pages/History';
import Dashboard from './pages/Dashboard';
import LoginForm from './components/LoginForm';
import Signup from './pages/Signup';
import About from './pages/About';
import Report from './pages/Report';
import CookiePreferences from './pages/CookiePreferences';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <BackendStatusBanner />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/scan" element={
            <ProtectedRoute>
              <Scan />
            </ProtectedRoute>
          } />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/recommendations" element={
            <ProtectedRoute>
              <ComprehensiveRecommendation />
            </ProtectedRoute>
          } />
          <Route path="/recommendations-enhanced" element={
            <ProtectedRoute>
              <RecommendationEnhanced />
            </ProtectedRoute>
          } />
          <Route path="/recommendations-simple" element={
            <ProtectedRoute>
              <Recommendation />
            </ProtectedRoute>
          } />
          <Route path="/history" element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          } />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/report" element={<Report />} />
          <Route path="/cookie-preferences" element={<CookiePreferences />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

  
export default App;